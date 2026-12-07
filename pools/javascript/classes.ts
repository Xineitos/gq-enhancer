import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Class Syntax";
const B = "Class Fields";
const C = "Static Methods and Properties";
const D = "Inheritance with extends";
const E = "Getters and Setters";
const F = "this Binding Pitfall: Methods as Callbacks";

export const pool: TopicPool = {
  kind: "topic",
  subject: "javascript",
  topicSlug: "classes",
  idPrefix: "js.class",
  questions: [
    q(A, "What are JavaScript classes built on?", ["A new object model", "Prototypes — classes are syntax over prototype-based inheritance", "Java classes", "Closures only"], 1, "Syntactic sugar (with some extras)."),
    q(A, "What does the constructor method do?", ["Deletes objects", "Runs when new creates an instance, to initialise it", "Defines static fields", "Nothing"], 1, "One per class."),
    q(A, "What happens if you call a class without new?", ["Works", "TypeError: Class constructor cannot be invoked without 'new'", "Returns undefined", "Creates a global"], 1, "Unlike old constructor functions."),
    q(A, "Where do methods defined in a class body live?", ["On each instance", "On the class's prototype, shared by instances", "On window", "In closures"], 1, "Memory efficient."),
    q(A, "What does typeof class A {} return?", ["\"class\"", "\"function\"", "\"object\"", "\"undefined\""], 1, "Classes are functions."),
    q(A, "Are class declarations hoisted like function declarations?", ["Yes", "No — using a class before its declaration throws", "Only in strict mode", "Only expressions"], 1, "Temporal dead zone."),
    q(A, "Do class bodies run in strict mode?", ["No", "Yes, automatically", "Only with 'use strict'", "Only static"], 1, "Always strict."),
    q(A, "What does p instanceof Person check?", ["Type of p", "Whether Person.prototype is in p's prototype chain", "Equality", "Property names"], 1, "Prototype chain check."),
    q(A, "What does this log?", ["undefined", "Hi, Ana", "Error", "Hi"], 1, "The constructor sets name; greet reads it.", `class Person {
  constructor(name) { this.name = name; }
  greet() { return "Hi, " + this.name; }
}
console.log(new Person("Ana").greet());`),

    q(B, "What is a public class field?", ["A static method", "A property declared in the class body, created on each instance", "A getter", "A prototype method"], 1, "count = 0;"),
    q(B, "What does #balance declare?", ["A comment", "A private field accessible only inside the class", "A static field", "A CSS variable"], 1, "Truly private."),
    q(B, "What happens if outside code reads account.#balance?", ["Returns it", "SyntaxError", "undefined", "null"], 1, "Private names can't be accessed outside."),
    q(B, "When are class field initialisers evaluated?", ["At class definition", "For each instance, when it's constructed", "Lazily on access", "Never"], 1, "Per instance."),
    q(B, "What's a popular use of arrow-function class fields?", ["Static data", "handleClick = () => {...} binds this to the instance automatically", "Inheritance", "Getters"], 1, "Solves callback this issues."),
    q(B, "What's a downside of arrow-function class fields?", ["None", "Each instance gets its own function copy (not shared on the prototype)", "They can't use this", "They're private"], 1, "Memory trade-off."),
    q(B, "Can private methods exist?", ["No", "Yes — #validate() {}", "Only static", "Only getters"], 1, "Private methods and accessors."),
    q(B, "How do you check if an object has a private field (ES2022)?", ["obj.#x !== undefined", "#x in obj", "hasPrivate(obj)", "Not possible"], 1, "Ergonomic brand checks."),

    q(C, "What does a static method belong to?", ["Each instance", "The class itself", "The prototype", "window"], 1, "Called as ClassName.method()."),
    q(C, "Can you call a static method on an instance (obj.create())?", ["Yes", "No — it's not on instances", "Only in strict mode", "Only once"], 1, "Use the class."),
    q(C, "What's a typical use for static methods?", ["Instance state", "Factory or utility functions like User.fromJSON(json)", "DOM events", "Private fields"], 1, "Class-level helpers."),
    q(C, "Inside a static method, what does this refer to?", ["The instance", "The class (constructor)", "window", "undefined always"], 1, "Static context."),
    q(C, "What does static count = 0 create?", ["An instance field", "A property on the class shared by all, accessed as ClassName.count", "A private field", "A getter"], 1, "Static field."),
    q(C, "Are static methods inherited by subclasses?", ["No", "Yes — Child.staticMethod() works", "Only fields", "Only private"], 1, "Classes inherit statics."),
    q(C, "What does a static initialization block (static { ... }) do?", ["Runs per instance", "Runs once when the class is evaluated to set up static state", "Defines a constructor", "Errors"], 1, "ES2022."),
    q(C, "Math.max is like which kind of method?", ["Instance method", "A static-style function on a namespace object", "Getter", "Private method"], 1, "Called on Math directly."),

    q(D, "What does class Dog extends Animal {} do?", ["Copies Animal", "Makes Dog inherit Animal's methods via the prototype chain", "Errors", "Creates a mixin"], 1, "Inheritance."),
    q(D, "What must a subclass constructor call before using this?", ["this.init()", "super(...)", "Animal()", "Nothing"], 1, "ReferenceError otherwise."),
    q(D, "If a subclass has no constructor, what happens?", ["Error", "A default constructor calls super(...args)", "Nothing is inherited", "this is undefined"], 1, "Implicit."),
    q(D, "How does a subclass method call the parent's version?", ["parent.speak()", "super.speak()", "Animal.speak()", "this.super()"], 1, "super refers to the parent prototype."),
    q(D, "What does this log?", ["Animal sound", "Woof", "Both", "Error"], 1, "The override is used.", `class Animal { speak() { return "Animal sound"; } }
class Dog extends Animal { speak() { return "Woof"; } }
console.log(new Dog().speak());`),
    q(D, "What does this log?", ["Woof", "Animal sound + Woof", "Error", "undefined"], 1, "super.speak() runs the parent version first.", `class Animal { speak() { return "Animal sound"; } }
class Dog extends Animal { speak() { return super.speak() + " + Woof"; } }
console.log(new Dog().speak());`),
    q(D, "Can a class extend more than one class?", ["Yes", "No — single inheritance (use mixins or composition)", "Up to two", "Only with interfaces"], 1, "One parent."),
    q(D, "Can you extend built-ins like Error or Array?", ["No", "Yes — e.g. class ValidationError extends Error", "Only Array", "Only in Node"], 1, "Custom errors."),
    q(D, "new Dog() instanceof Animal returns?", ["false", "true", "Error", "undefined"], 1, "Animal.prototype is in the chain."),
    q(D, "What is often preferred over deep inheritance hierarchies?", ["More inheritance", "Composition — combining smaller objects or functions", "Global variables", "eval"], 1, "Flexible design."),

    q(E, "What does get fullName() { ... } define?", ["A method you call with ()", "A property accessed without parentheses that runs a function", "A static field", "A private field"], 1, "user.fullName."),
    q(E, "What does set age(v) { ... } let you do?", ["Read age", "Run validation logic when age is assigned", "Delete age", "Nothing"], 1, "user.age = 30 calls it."),
    q(E, "What happens with a getter but no setter when you assign to it in strict mode?", ["Works", "TypeError — cannot set a property that has only a getter", "Silently ignored always", "Creates a field"], 1, "Classes are strict."),
    q(E, "Why might a setter store into _age or #age?", ["Style", "Assigning this.age inside set age() would call the setter again, recursing forever", "Required", "Speed"], 1, "Use a different backing field."),
    q(E, "What does this log?", ["Ana Lopez", "undefined", "Error", "[Function]"], 0, "Getters are accessed like properties.", `class User {
  constructor(f, l) { this.first = f; this.last = l; }
  get fullName() { return this.first + " " + this.last; }
}
console.log(new User("Ana", "Lopez").fullName);`),
    q(E, "Are getters defined in a class on the prototype?", ["No, on instances", "Yes", "Only static", "Only private"], 1, "Shared accessors."),
    q(E, "When is a getter a good choice?", ["For expensive network calls", "For cheap derived values like fullName or area", "Never", "For events"], 1, "Avoid surprising side effects."),

    q(F, "What does this log?", ["Ana", "undefined", "An error", "window"], 1, "The method loses its this when passed as a callback.", `class User {
  name = "Ana";
  sayName() { console.log(this?.name); }
}
const u = new User();
setTimeout(u.sayName, 0);`),
    q(F, "Why does passing obj.method as a callback lose this?", ["Bug", "this depends on how a function is called; the callback is called without obj", "Closures", "Strict mode only"], 1, "Detached method."),
    q(F, "Which fix keeps this bound?", ["setTimeout(u.sayName)", "setTimeout(() => u.sayName())", "setTimeout(sayName)", "setTimeout(this.sayName)"], 1, "Arrow wrapper calls it on u."),
    q(F, "What does u.sayName.bind(u) return?", ["The result", "A new function with this permanently set to u", "undefined", "u"], 1, "bind creates a bound function."),
    q(F, "How do class components in React typically avoid this problem?", ["Ignore it", "Bind in the constructor or use arrow-function class fields", "Use static methods", "Use getters"], 1, "Classic pattern."),
    q(F, "In an event listener, button.addEventListener('click', obj.handle), what's this inside handle?", ["obj", "The button element", "window", "undefined"], 1, "DOM listeners set this to the element."),
    q(A, "Can a class have more than one constructor?", ["Yes", "No — only one constructor per class", "Up to two", "Only with static"], 1, "Use default parameters or static factories."),
    q(D, "What does Object.getPrototypeOf(Dog.prototype) === Animal.prototype return?", ["false", "true", "Error", "undefined"], 1, "That's the inheritance link."),
  ],
};
