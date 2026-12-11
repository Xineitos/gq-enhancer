// Sample database for runnable SQL lessons (DuckDB, in the browser). Every run starts from a fresh
// copy, so UPDATE / MERGE / CREATE in one run never leak into the next. Dates are relative to
// today so "last 7 days" style queries always find rows. The data has deliberate problems for the
// data-quality and validation lessons: NULL customers, a duplicate order, a bad status, a product
// that doesn't exist, target rows that don't match the source, a NULL in blocked_customers.

export const SAMPLE_TABLES: { name: string; columns: string }[] = [
  { name: "orders", columns: "order_id, customer_id, amount, status, region, order_date, discount, currency, quantity, product_id, last_modified" },
  { name: "customers", columns: "customer_id, name, email, city, region" },
  { name: "blocked_customers", columns: "customer_id" },
  { name: "employees", columns: "employee_id, name, manager_id" },
  { name: "stores", columns: "store_id, name, city" },
  { name: "dim_date", columns: "date, year, month, day_name" },
  { name: "daily_sales", columns: "order_date, daily_revenue" },
  { name: "product_sales", columns: "region, product_id, revenue" },
  { name: "today / yesterday", columns: "id" },
  { name: "src.orders", columns: "order_id, customer_id, amount, currency, order_date, last_modified" },
  { name: "dw.fact_orders", columns: "order_id, customer_id, amount, amount_usd, order_date" },
  { name: "ref.fx_rates", columns: "currency, rate_date, rate_to_usd" },
  { name: "staging.orders", columns: "order_id, customer_id, product_id, status, quantity, order_date, ship_date, load_date" },
  { name: "dw.dim_product", columns: "product_id, name" },
  { name: "dw.dim_customer", columns: "customer_id, name, email, updated_at" },
  { name: "staging.customer_changes", columns: "customer_id, name, email, last_modified, is_deleted" },
  { name: "etl.watermarks", columns: "table_name, last_value" },
];

export const SAMPLE_SQL = `
CREATE SCHEMA src; CREATE SCHEMA dw; CREATE SCHEMA staging; CREATE SCHEMA ref; CREATE SCHEMA etl;

CREATE TABLE customers AS SELECT * FROM (VALUES
  ('C1', 'Ana Silva',    'ana@gmail.com',      'Lisbon',   'EU'),
  ('C2', 'Ben Okafor',   'ben@outlook.com',    'London',   'UK'),
  ('C3', 'Carla Mendes', 'carla@gmail.com',    'Porto',    'EU'),
  ('C4', 'Dev Patel',    'dev@yahoo.com',      'Leeds',    'UK'),
  ('C5', 'Eva Novak',    'eva@gmail.com',      'Prague',   'EU'),
  ('C6', 'Femi Ade',     'femi@mail.com',      'Lagos',    'AF'),
  ('C7', 'Grace Lee',    'grace@gmail.com',    'New York', 'US'),
  ('C8', 'Anabel Ruiz',  'anabel@hotmail.com', 'Madrid',   'EU')
) t(customer_id, name, email, city, region);

CREATE TABLE orders AS
SELECT 1000 + i AS order_id,
       CASE WHEN i IN (7, 23, 41) THEN NULL ELSE 'C' || ((i * 5) % 7 + 1) END AS customer_id,
       CAST(((i * 37) % 97) * 9.5 + 8 AS DECIMAL(10, 2)) AS amount,
       ['PAID', 'PAID', 'SHIPPED', 'PENDING', 'CANCELLED'][(i % 5) + 1] AS status,
       ['EU', 'UK', 'US', 'EU'][(i % 4) + 1] AS region,
       CAST(CURRENT_DATE - CAST((i * 7) % 20 AS INTEGER) AS DATE) AS order_date,
       CAST(CASE WHEN i % 3 = 0 THEN 10 WHEN i % 7 = 0 THEN 5 END AS DECIMAL(10, 2)) AS discount,
       ['EUR', 'GBP', 'USD'][(i % 3) + 1] AS currency,
       (i % 4) + 1 AS quantity,
       'P' || ((i % 6) + 1) AS product_id,
       CAST(CURRENT_DATE - CAST((i * 7) % 20 AS INTEGER) AS TIMESTAMP) + to_minutes((i * 37) % 1440) AS last_modified
FROM range(1, 61) r(i);

-- A regular customer: C1 also ordered almost every day this week (for HAVING COUNT(*) > 5 examples)
INSERT INTO orders
SELECT 1060 + i, 'C1', CAST(20 + i * 13.5 AS DECIMAL(10, 2)), 'PAID', 'EU', CAST(CURRENT_DATE - CAST(i % 8 AS INTEGER) AS DATE),
       NULL, 'EUR', 1, 'P' || ((i % 5) + 1), CAST(CURRENT_DATE - CAST(i % 8 AS INTEGER) AS TIMESTAMP) + to_minutes(i * 61)
FROM range(1, 9) r(i);

CREATE TABLE blocked_customers AS SELECT * FROM (VALUES ('C2'), (NULL)) t(customer_id);

CREATE TABLE employees AS SELECT * FROM (VALUES
  (1, 'Maya', NULL), (2, 'Omar', 1), (3, 'Lena', 1), (4, 'Theo', 2), (5, 'Ivy', 2), (6, 'Sam', 3)
) t(employee_id, name, manager_id);

CREATE TABLE stores AS SELECT * FROM (VALUES ('S1', 'Downtown', 'Lisbon'), ('S2', 'Riverside', 'London'), ('S3', 'Airport', 'Porto')) t(store_id, name, city);

CREATE TABLE dim_date AS
SELECT d AS date, year(d) AS year, month(d) AS month, dayname(d) AS day_name
FROM (SELECT CAST(DATE '2025-01-01' + CAST(n AS INTEGER) AS DATE) AS d FROM range(0, 1461) r(n));

CREATE TABLE daily_sales AS SELECT order_date, SUM(amount) AS daily_revenue FROM orders GROUP BY order_date ORDER BY order_date;
CREATE TABLE product_sales AS SELECT region, product_id, SUM(amount) AS revenue FROM orders GROUP BY region, product_id;

CREATE TABLE today AS SELECT * FROM (VALUES (1), (2), (3), (4), (5)) t(id);
CREATE TABLE yesterday AS SELECT * FROM (VALUES (3), (4), (5), (6), (7)) t(id);

CREATE TABLE src.orders AS SELECT order_id, customer_id, amount, currency, order_date, last_modified FROM orders;

CREATE TABLE ref.fx_rates AS
SELECT c.currency, d.order_date AS rate_date, c.rate AS rate_to_usd
FROM (SELECT DISTINCT order_date FROM orders) d
CROSS JOIN (VALUES ('EUR', 1.08), ('GBP', 1.27), ('USD', 1.00)) c(currency, rate);

-- Target: two rows missing, one amount changed, one wrong USD conversion, one extra row
CREATE TABLE dw.fact_orders AS
SELECT s.order_id, s.customer_id,
       CASE WHEN s.order_id = 1012 THEN s.amount + 1 ELSE s.amount END AS amount,
       CASE WHEN s.order_id = 1020 THEN ROUND(s.amount * r.rate_to_usd, 2) + 3 ELSE ROUND(s.amount * r.rate_to_usd, 2) END AS amount_usd,
       s.order_date
FROM src.orders s JOIN ref.fx_rates r ON r.currency = s.currency AND r.rate_date = s.order_date
WHERE s.order_id NOT IN (1005, 1030);
INSERT INTO dw.fact_orders VALUES (1999, 'C1', 42.00, 45.36, CURRENT_DATE);

CREATE TABLE dw.dim_product AS SELECT * FROM (VALUES ('P1', 'Laptop'), ('P2', 'Mouse'), ('P3', 'Monitor'), ('P4', 'Keyboard'), ('P5', 'Headset')) t(product_id, name);

-- Staging: a duplicate, a bad status, quantity 0, shipped before ordered, a NULL customer, product P6 missing from dim_product
CREATE TABLE staging.orders AS
SELECT order_id, customer_id, product_id,
       CASE WHEN order_id = 1015 THEN 'LOST' WHEN status = 'CANCELLED' THEN 'PENDING' ELSE status END AS status,
       CASE WHEN order_id = 1016 THEN 0 ELSE quantity END AS quantity,
       order_date,
       CASE WHEN order_id = 1017 THEN order_date - 2 ELSE order_date + 2 END AS ship_date,
       order_date AS load_date
FROM orders;
INSERT INTO staging.orders SELECT * FROM staging.orders WHERE order_id = 1010;

CREATE TABLE dw.dim_customer AS SELECT customer_id, name, email, CAST(CURRENT_DATE - 30 AS TIMESTAMP) AS updated_at FROM customers;
CREATE TABLE staging.customer_changes AS SELECT * FROM (VALUES
  ('C2', 'Ben Okafor', 'ben.okafor@outlook.com', CAST(CURRENT_DATE AS TIMESTAMP), 0),
  ('C3', 'Carla Mendes', 'carla@gmail.com', CAST(CURRENT_DATE AS TIMESTAMP), 1),
  ('C9', 'Hugo Martin', 'hugo@gmail.com', CAST(CURRENT_DATE AS TIMESTAMP), 0)
) t(customer_id, name, email, last_modified, is_deleted);

CREATE TABLE etl.watermarks AS SELECT 'orders' AS table_name, TIMESTAMP '2026-12-06 23:59:58' AS last_value;
`;
