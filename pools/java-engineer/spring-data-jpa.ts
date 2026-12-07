import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Entities";
const B = "Repository Interfaces";
const C = "Derived Query Methods";
const D = "@Query: JPQL and Native SQL";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "spring-data-jpa",
  idPrefix: "je.jpa",
  questions: [
    q(A, "What does @Entity mark?", ["A REST resource", "A class mapped to a database table", "A Spring bean", "A DTO"], 1, "Entities are persistent domain objects."),
    q(A, "What does @Id mark?", ["A foreign key", "The primary key field", "A unique index", "The table name"], 1, "Every entity needs an identifier."),
    q(A, "What does @GeneratedValue(strategy = GenerationType.IDENTITY) do?", ["Generates UUIDs in Java", "Lets the database auto-increment the id", "Copies another id", "Nothing"], 1, "IDENTITY uses the database's auto-increment column."),
    q(A, "What does @Table(name = \"customers\") change?", ["The entity name in JPQL", "The table the entity maps to", "The schema", "Nothing"], 1, "Without it, the table name defaults from the entity name."),
    q(A, "What does @Column(nullable = false) express?", ["The column is optional", "The column must not be NULL", "The column is unique", "The column is indexed"], 1, "It maps to a NOT NULL constraint in generated schemas."),
    q(A, "What kind of constructor does JPA require on an entity?", ["None", "A no-argument constructor (it can be protected)", "An all-args constructor", "A static factory"], 1, "The provider instantiates entities reflectively."),
    q(A, "Many orders belong to one customer. Which annotation goes on Order.customer?", ["@OneToMany", "@ManyToOne", "@OneToOne", "@ManyToMany"], 1, "Many orders to one customer."),
    q(A, "What does mappedBy = \"customer\" on @OneToMany indicate?", ["The owning side", "The inverse side — the Order.customer field owns the relationship", "A join table", "Cascade delete"], 1, "The foreign key lives on the other side."),
    q(A, "What is the default fetch type for @OneToMany?", ["EAGER", "LAZY", "IMMEDIATE", "NONE"], 1, "Collections are lazy by default; @ManyToOne is eager by default."),
    q(A, "What does @Transient on an entity field do?", ["Makes it unique", "Excludes it from persistence", "Encrypts it", "Makes it lazy"], 1, "The field isn't stored in the database."),

    q(B, "In interface CustomerRepository extends JpaRepository<Customer, Long>, what are the type arguments?", ["Long entity, Customer id", "Customer is the entity, Long is the id type", "Both entities", "Return types"], 1, "JpaRepository<EntityType, IdType>."),
    q(B, "Who writes the implementation of a Spring Data repository interface?", ["You must", "Spring Data generates it at runtime", "Hibernate's codegen at build time", "Nobody — it fails"], 1, "You only declare the interface."),
    q(B, "What does findById(id) return?", ["The entity or null", "Optional<T>", "A List<T>", "A boolean"], 1, "Optional makes the 'not found' case explicit."),
    q(B, "What does save() do with an entity whose id is null (auto-generated)?", ["Updates a row", "Inserts a new row", "Throws", "Deletes"], 1, "New entities are persisted; existing ones are merged."),
    q(B, "What does repo.count() return?", ["The first entity", "The number of rows", "Pages", "Columns"], 1, "It counts all entities."),
    q(B, "What does existsById(id) return?", ["Optional", "boolean", "int", "The entity"], 1, "A quick existence check."),
    q(B, "What does findAll(PageRequest.of(0, 20, Sort.by(\"name\"))) return?", ["All rows", "The first page of 20 customers sorted by name", "20 random rows", "Page 20"], 1, "Pages are zero-based."),
    q(B, "What extra does a Page<T> carry compared with a List<T>?", ["Nothing", "Paging metadata such as total elements and total pages", "Sorting only", "Locks"], 1, "Useful for building pagination in a UI."),
    q(B, "How does JpaRepository relate to CrudRepository?", ["Unrelated", "JpaRepository extends it and adds JPA-specific features like flush, batch operations and paging/sorting", "CrudRepository extends JpaRepository", "They're identical"], 1, "JpaRepository is the richer interface."),
    q(B, "What does deleteById(id) do?", ["Soft-deletes", "Deletes the entity with that id", "Returns it", "Clears the table"], 1, "It removes the row."),

    q(C, "What query does List<Customer> findByCity(String city) run?", ["SELECT * with no filter", "WHERE city = ?", "WHERE city LIKE ?", "ORDER BY city"], 1, "Spring builds the query from the method name."),
    q(C, "What does findByCityAndActiveTrue(String city) filter on?", ["city = ? OR active", "city = ? AND active = true", "active only", "city only"], 1, "Keywords combine conditions."),
    q(C, "What does findByNameContainingIgnoreCase(\"an\") match?", ["Names equal to an", "Names containing 'an', case-insensitively", "Names starting with an", "Nothing"], 1, "Containing → LIKE %an%."),
    q(C, "What does Optional<Customer> findFirstByOrderByIdDesc() return?", ["The oldest customer", "The customer with the highest id", "All customers", "A count"], 1, "Ordered descending, first result."),
    q(C, "What does long countByActiveFalse() return?", ["Active customers", "The number of inactive customers", "A list", "A boolean"], 1, "countBy counts matching rows."),
    q(C, "What does boolean existsByName(String name) return?", ["The entity", "Whether any customer has that name", "A count", "Optional"], 1, "existsBy returns a boolean."),
    q(C, "What does findByAgeGreaterThan(30) filter?", ["age >= 30", "age > 30", "age < 30", "age = 30"], 1, "GreaterThan is strictly greater."),
    q(C, "Which keyword filters a date range in a derived method?", ["Range", "Between", "From", "Within"], 1, "e.g. findByCreatedAtBetween(start, end)."),
    q(C, "What does findByStatusIn(List<String> statuses) generate?", ["status = ?", "status IN (...)", "status LIKE ?", "NOT IN"], 1, "In maps to SQL IN."),
    q(C, "What does findByEmailIsNull() return?", ["Customers with an email", "Customers whose email is NULL", "All", "Nothing"], 1, "IsNull checks for NULL."),
    q(C, "A repository declares findByNickname but Customer has no nickname field. What happens?", ["Returns empty", "Startup fails — no such property", "Ignored", "Runtime 404"], 1, "Derived queries are validated when the app starts."),
    q(C, "What does findTop3ByOrderByTotalDesc() return?", ["The 3 smallest totals", "The 3 orders with the largest totals", "3 random orders", "Totals only"], 1, "Top/First limit the results."),

    q(D, "What query language does @Query use by default?", ["Native SQL", "JPQL", "HQL only for MySQL", "Criteria API"], 1, "Set nativeQuery = true for raw SQL."),
    q(D, "What do JPQL queries refer to?", ["Table and column names", "Entity classes and their fields", "JSON paths", "Indexes"], 1, "SELECT c FROM Customer c — not the table name."),
    q(D, "What does nativeQuery = true do?", ["Makes it faster always", "Runs the query as raw SQL against tables", "Uses JPQL", "Caches it"], 1, "Native queries use real table/column names."),
    q(D, "How is :city bound in @Query(\"... WHERE c.city = :city\")?", ["By position", "From a parameter annotated @Param(\"city\")", "From a field", "From properties"], 1, "Named parameters match @Param names."),
    q(D, "What does ?1 refer to in a @Query?", ["The first result", "The first method argument", "Page 1", "Column 1"], 1, "Positional parameters are 1-based."),
    q(D, "What does an UPDATE or DELETE @Query additionally need?", ["Nothing", "@Modifying (and a transaction)", "nativeQuery = true", "@Lock"], 1, "@Modifying marks it as a write query."),
    q(D, "What does a @Modifying query method usually return?", ["The entity", "An int — the number of rows affected", "void only", "Optional"], 1, "You can see how many rows changed."),
    q(D, "What does JOIN FETCH in a JPQL query do?", ["Deletes joined rows", "Loads the association in the same query", "Creates a join table", "Adds an index"], 1, "It avoids extra lazy-loading queries."),
    q(D, "A repository method returns interface CustomerName { String getName(); }. What's this called?", ["A DTO entity", "A projection — only the needed fields are selected", "A native query", "A view"], 1, "Interface projections fetch less data."),
    q(D, "Can a @Query method accept a Pageable parameter?", ["No", "Yes — it pages the query's results", "Only native", "Only for counts"], 1, "Paging works with custom queries too."),

    q(E, "Loading 100 orders, then touching each order's lazy customer, runs 101 queries. What's this called?", ["Batching", "The N+1 select problem", "Caching", "Sharding"], 1, "One query for the list plus one per element."),
    q(E, "How do you fix an N+1 problem?", ["Add more indexes only", "Use a JOIN FETCH query or @EntityGraph", "Make everything EAGER always", "Use native SQL only"], 1, "Fetch what you need in one query."),
    q(E, "What causes LazyInitializationException?", ["A missing @Id", "Accessing a lazy association after the persistence context / transaction has closed", "A null field", "Duplicate keys"], 1, "Load it inside the transaction or fetch it eagerly for that query."),
    q(E, "repo.findById(99).get() when no row 99 exists throws...", ["NullPointerException", "NoSuchElementException", "EntityNotFoundException", "Nothing — returns null"], 1, "Use orElseThrow with a meaningful exception."),
    q(E, "A non-native @Query uses the table name customers instead of the entity Customer. What happens?", ["It works", "It fails — JPQL needs entity names", "It's slower", "It's cached"], 1, "Use entity and field names in JPQL."),
    q(E, "Why should you use the object returned by save()?", ["It's required syntax", "It may be a different (merged) instance with the generated id and current state", "The original is deleted", "No reason"], 1, "merge returns the managed instance."),
    q(E, "Inside a @Transactional method you load an entity and change a field but never call save(). What happens?", ["Nothing is saved", "The change is flushed on commit (dirty checking)", "An exception", "It's saved twice"], 1, "Managed entities are tracked automatically."),
    q(E, "Why is basing an entity's equals/hashCode on a generated id tricky?", ["Ids are strings", "The id is null until the entity is saved, so equality changes", "Hibernate forbids it", "It's always fine"], 1, "Entities in hash sets can get lost when the id appears."),
  ],
};
