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
    q(A, "What does @Entity mark?", ["A REST resource exposed by Spring", "A class mapped to a database table", "A Spring bean managed by the context", "A DTO returned from a controller"], 1, "Entities are persistent domain objects."),
    q(A, "What does @Id mark?", ["A foreign key", "The primary key field", "A unique index", "The table name"], 1, "Every entity needs an identifier."),
    q(A, "What does @GeneratedValue(strategy = GenerationType.IDENTITY) do?", ["Generates UUIDs in Java before saving", "Lets the database auto-increment the id", "Copies the id from another entity", "Nothing until a sequence is defined"], 1, "IDENTITY uses the database's auto-increment column."),
    q(A, "What does @Table(name = \"customers\") change?", ["The entity name in JPQL", "The table the entity maps to", "The schema", "Nothing"], 1, "Without it, the table name defaults from the entity name."),
    q(A, "What does @Column(nullable = false) express?", ["The column is optional", "The column must not be NULL", "The column is unique", "The column is indexed"], 1, "It maps to a NOT NULL constraint in generated schemas."),
    q(A, "What kind of constructor does JPA require on an entity?", ["None — any constructor will do", "A no-args constructor (it may be protected)", "An all-args constructor for every field", "A static factory method named of()"], 1, "The provider instantiates entities reflectively."),
    q(A, "Many orders belong to one customer. Which annotation goes on Order.customer?", ["@OneToMany", "@ManyToOne", "@OneToOne", "@ManyToMany"], 1, "Many orders to one customer."),
    q(A, "What does mappedBy = \"customer\" on @OneToMany indicate?", ["This side owns the relationship", "The inverse side — Order.customer owns it", "A join table named customer is used", "Deletes cascade to the customer"], 1, "The foreign key lives on the other side."),
    q(A, "What is the default fetch type for @OneToMany?", ["EAGER", "LAZY", "IMMEDIATE", "NONE"], 1, "Collections are lazy by default; @ManyToOne is eager by default."),
    q(A, "What does @Transient on an entity field do?", ["Makes the field's value unique", "Excludes the field from persistence", "Encrypts the field's value", "Loads the field lazily"], 1, "The field isn't stored in the database."),

    q(B, "In interface CustomerRepository extends JpaRepository<Customer, Long>, what are the type arguments?", ["Long is the entity; Customer is the id", "Customer is the entity; Long is the id type", "Both are entity types", "They're the return types"], 1, "JpaRepository<EntityType, IdType>."),
    q(B, "Who writes the implementation of a Spring Data repository interface?", ["You must", "Spring Data generates it at runtime", "Hibernate's codegen at build time", "Nobody — it fails"], 1, "You only declare the interface."),
    q(B, "What does findById(id) return?", ["The entity or null", "Optional<T>", "A List<T>", "A boolean"], 1, "Optional makes the 'not found' case explicit."),
    q(B, "What does save() do with an entity whose id is null (auto-generated)?", ["Updates a row", "Inserts a new row", "Throws", "Deletes"], 1, "New entities are persisted; existing ones are merged."),
    q(B, "What does repo.count() return?", ["The first entity", "The number of rows", "Pages", "Columns"], 1, "It counts all entities."),
    q(B, "What does existsById(id) return?", ["Optional", "boolean", "int", "The entity"], 1, "A quick existence check."),
    q(B, "What does findAll(PageRequest.of(0, 20, Sort.by(\"name\"))) return?", ["All rows, sorted by name", "The first page of 20, sorted by name", "20 random rows from the table", "The 20th page of customers"], 1, "Pages are zero-based."),
    q(B, "What extra does a Page<T> carry compared with a List<T>?", ["Nothing beyond the elements themselves", "Metadata like total elements and pages", "Sorting information, and nothing else", "Database locks held on the rows"], 1, "Useful for building pagination in a UI."),
    q(B, "How does JpaRepository relate to CrudRepository?", ["They're unrelated interfaces", "JpaRepository extends it, adding flush, batching, paging and sorting", "CrudRepository extends JpaRepository and adds JPA-specific features", "They're identical interfaces with two names"], 1, "JpaRepository is the richer interface."),
    q(B, "What does deleteById(id) do?", ["Soft-deletes it with a flag", "Deletes the entity with that id", "Returns the entity with that id", "Clears every row in the table"], 1, "It removes the row."),

    q(C, "What query does List<Customer> findByCity(String city) run?", ["SELECT * with no filter", "WHERE city = ?", "WHERE city LIKE ?", "ORDER BY city"], 1, "Spring builds the query from the method name."),
    q(C, "What does findByCityAndActiveTrue(String city) filter on?", ["city = ? OR active", "city = ? AND active = true", "active only", "city only"], 1, "Keywords combine conditions."),
    q(C, "What does findByNameContainingIgnoreCase(\"an\") match?", ["Names exactly equal to the text \"an\"", "Names containing \"an\", any case", "Names that start with the text \"an\"", "Nothing — the method name is invalid"], 1, "Containing → LIKE %an%."),
    q(C, "What does Optional<Customer> findFirstByOrderByIdDesc() return?", ["The customer with the lowest id", "The customer with the highest id", "Every customer, sorted by id", "A count of the customers"], 1, "Ordered descending, first result."),
    q(C, "What does long countByActiveFalse() return?", ["The active customers as a list", "The number of inactive customers", "A list of inactive customers", "true if any are inactive"], 1, "countBy counts matching rows."),
    q(C, "What does boolean existsByName(String name) return?", ["The matching customer entity", "Whether any customer has that name", "A count of matching customers", "An Optional holding the customer"], 1, "existsBy returns a boolean."),
    q(C, "What does findByAgeGreaterThan(30) filter?", ["age >= 30", "age > 30", "age < 30", "age = 30"], 1, "GreaterThan is strictly greater."),
    q(C, "Which keyword filters a date range in a derived method?", ["Range", "Between", "From", "Within"], 1, "e.g. findByCreatedAtBetween(start, end)."),
    q(C, "What does findByStatusIn(List<String> statuses) generate?", ["status = ?", "status IN (...)", "status LIKE ?", "NOT IN"], 1, "In maps to SQL IN."),
    q(C, "What does findByEmailIsNull() return?", ["Customers with an email", "Customers whose email is NULL", "All", "Nothing"], 1, "IsNull checks for NULL."),
    q(C, "A repository declares findByNickname but Customer has no nickname field. What happens?", ["It returns an empty list at runtime", "Startup fails — no such property", "The method is silently ignored", "It returns a 404 at runtime"], 1, "Derived queries are validated when the app starts."),
    q(C, "What does findTop3ByOrderByTotalDesc() return?", ["The 3 orders with the smallest totals", "The 3 orders with the largest totals", "3 random orders from the table", "Only the top 3 total values"], 1, "Top/First limit the results."),

    q(D, "What query language does @Query use by default?", ["Native SQL", "JPQL", "HQL only for MySQL", "Criteria API"], 1, "Set nativeQuery = true for raw SQL."),
    q(D, "What do JPQL queries refer to?", ["Table and column names", "Entity classes and their fields", "JSON paths in documents", "Database indexes"], 1, "SELECT c FROM Customer c — not the table name."),
    q(D, "What does nativeQuery = true do?", ["Makes the query faster in every case", "Runs the query as raw SQL against tables", "Makes it use JPQL syntax", "Caches the query's results"], 1, "Native queries use real table/column names."),
    q(D, "How is :city bound in @Query(\"... WHERE c.city = :city\")?", ["By position, in declaration order", "From a @Param(\"city\") parameter", "From a field on the repository", "From the application properties"], 1, "Named parameters match @Param names."),
    q(D, "What does ?1 refer to in a @Query?", ["The first row of the result", "The first method argument", "Page 1 of the results", "Column 1 of the table"], 1, "Positional parameters are 1-based."),
    q(D, "What does an UPDATE or DELETE @Query additionally need?", ["Nothing beyond the @Query itself", "@Modifying, plus a transaction", "nativeQuery = true on the query", "@Lock on the repository method"], 1, "@Modifying marks it as a write query."),
    q(D, "What does a @Modifying query method usually return?", ["The updated entity", "An int: the rows affected", "void, and nothing else", "An Optional of the entity"], 1, "You can see how many rows changed."),
    q(D, "What does JOIN FETCH in a JPQL query do?", ["Deletes the joined rows afterwards", "Loads the association in one query", "Creates a join table for the relation", "Adds an index on the join column"], 1, "It avoids extra lazy-loading queries."),
    q(D, "A repository method returns interface CustomerName { String getName(); }. What's this called?", ["A DTO entity mapped onto a view", "A projection selecting only those fields", "A native query over the customer table", "A database view of the customers"], 1, "Interface projections fetch less data."),
    q(D, "Can a @Query method accept a Pageable parameter?", ["No — @Query can't page results", "Yes — it pages the query's results", "Only for native queries", "Only for count queries"], 1, "Paging works with custom queries too."),

    q(E, "Loading 100 orders, then touching each order's lazy customer, runs 101 queries. What's this called?", ["Batching of the lazy loads", "The N+1 select problem", "Second-level caching", "Database sharding"], 1, "One query for the list plus one per element."),
    q(E, "How do you fix an N+1 problem?", ["Add more indexes, and nothing else", "A JOIN FETCH query or an @EntityGraph", "Make every association EAGER", "Use native SQL for everything"], 1, "Fetch what you need in one query."),
    q(E, "What causes LazyInitializationException?", ["A missing @Id field on the entity class", "Using a lazy link after the session ends", "A null value stored in a non-null field", "Duplicate primary keys inside the table"], 1, "Load it inside the transaction or fetch it eagerly for that query."),
    q(E, "repo.findById(99).get() when no row 99 exists throws...", ["NullPointerException", "NoSuchElementException", "EntityNotFoundException", "Nothing — returns null"], 1, "Use orElseThrow with a meaningful exception."),
    q(E, "A non-native @Query uses the table name customers instead of the entity Customer. What happens?", ["It works the same as with entity names", "It fails — JPQL needs entity names", "It works, but runs more slowly", "It works, and the result is cached"], 1, "Use entity and field names in JPQL."),
    q(E, "Why should you use the object returned by save()?", ["It's required by the method syntax", "It may be a merged instance with the generated id", "The original object is deleted on save", "There's no reason to use it"], 1, "merge returns the managed instance."),
    q(E, "Inside a @Transactional method you load an entity and change a field but never call save(). What happens?", ["Nothing is saved without calling save()", "It's flushed on commit (dirty checking)", "An exception is thrown when committing", "It's saved twice when the method ends"], 1, "Managed entities are tracked automatically."),
    q(E, "Why is basing an entity's equals/hashCode on a generated id tricky?", ["Generated ids are always strings", "The id is null until saved, so equality shifts", "Hibernate forbids overriding equals at all", "It's always fine to base equality on ids"], 1, "Entities in hash sets can get lost when the id appears."),
  ],
};
