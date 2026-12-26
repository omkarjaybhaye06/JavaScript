/*
============================================================
JAVASCRIPT OOP - COMPLETE REFERENCE FILE
============================================================
OOP = Object-Oriented Programming.

Definition:
OOP is a programming approach where code is organized around
objects containing properties (data) and methods (behavior).
Main advantages: Code reusability, Data protection, Code organization, Maintainability, Scalability

Four Pillars:
1. Encapsulation
2. Inheritance
3. Polymorphism
4. Abstraction

JavaScript supports OOP using objects, constructor functions, prototypes and ES6 classes.
============================================================
1. OBJECT, PROPERTIES AND METHODS
============================================================

Object:
Collection of key-value pairs.

Properties:
Store data or characteristics of an object.

Methods:
Functions associated with an object that define its behavior.

Example:
name and age = Properties
displayDetails() = Method
============================================================
*/

const student = {
  // Properties (Object data)
  name: "Omkar",
  age: 24,
  course: "MERN",

  // Method (Object behavior)
  displayDetails: function () {
    // this refers to the object calling this method
    console.log(this.name);
    console.log(this.age);
    console.log(this.course);
  },
};

// Access object properties using dot notation
console.log(student.name); // Output: Omkar

// Access object properties using bracket notation
console.log(student["age"]); // Output: 24

// Call object method
student.displayDetails();
// Output:
// Omkar
// 24
// MERN

/* ============================================================
2. DIFFERENT WAYS TO CREATE OBJECTS
============================================================ */

// METHOD 1: Object Literal
// Definition: Directly creates an object using curly braces.

const person1 = {
  name: "Amit",
  age: 25,
};

console.log(person1.name); // Output: Amit

// METHOD 2: Using new Object()
// Definition: Creates an object using JavaScript's Object constructor.

const person2 = new Object();
person2.name = "Rohit";
person2.age = 26;
console.log(person2.name); // Output: Rohit

// METHOD 3: Constructor Function
// Definition: A regular function used with new to create multiple objects with similar properties and behavior.

function EmployeeConstructor(id, name) {
  // this refers to the newly created object
  this.id = id;
  this.name = name;
}
const emp1 = new EmployeeConstructor(101, "Omkar");
const emp2 = new EmployeeConstructor(102, "Amit");
console.log(emp1.name); // Output: Omkar
console.log(emp2.name); // Output: Amit

// METHOD 4: ES6 Class
// Definition: A class is a blueprint for creating objects.

class PersonClass {
  constructor(name, age) {
    // Initialize object properties
    this.name = name;
    this.age = age;
  }
}

const person3 = new PersonClass("Jay", 24);

console.log(person3.name); // Output: Jay

// METHOD 5: Object.create()
// Definition: Creates an object with a specified prototype.

const parentObject = {
  greet: function () {
    console.log("Hello from parent object");
  },
};

const childObject = Object.create(parentObject);
childObject.name = "Omkar";
childObject.greet(); // greet() is inherited from parentObject // Output: Hello from parent object

/*
============================================================
3. THIS KEYWORD
============================================================

Definition:
this refers to the execution context associated with the current function invocation.

Important:
1. Object method: this refers to the calling object.
2. Regular function in strict mode: this is undefined.
3. Arrow function: inherits this from surrounding scope.
4. Constructor with new: this refers to the new object.
============================================================ */

const thisExample = {
  name: "Omkar",

  display: function () {
    // display is a regular function. another way to write the regular function is function display() {}
    console.log(this.name);
  },
};
thisExample.display(); // Output: Omkar

// Arrow function inherits this from surrounding method scope
const arrowThisExample = {
  name: "John",

  display: function () {
    const showName = () => {
      console.log(this.name);
    };

    showName();
  },
};
arrowThisExample.display(); // Output: John

// Regular function in strict mode has its own this. When called directly, this is undefined.
function regularFunctionThis() {
  console.log(this);
}
regularFunctionThis(); // Output: undefined

/*
============================================================
4. CONSTRUCTOR FUNCTION AND NEW KEYWORD
============================================================

Constructor Function:
A regular function used to create multiple similar objects.

new keyword internally:
1. Creates a new object.
2. Links it to the constructor's prototype.
3. Executes the constructor with this referring to the object.
4. Returns the object unless another object is explicitly returned.

Constructor functions are conventionally named using PascalCase.
============================================================
*/

function CarConstructor(brand, color) {
  this.brand = brand;
  this.color = color;

  this.start = function () {
    console.log(this.brand + " started");
  };
}

const car1 = new CarConstructor("BMW", "Black");
const car2 = new CarConstructor("Audi", "White");

car1.start(); // Output: BMW started
console.log(car2.color); // Output: White

// ============================================================
// 5. CLASS AND CONSTRUCTOR
// ============================================================
//
// Class:
// Blueprint used to create objects.
//
// Constructor:
// Special method that initializes an object's properties.
//
// Important:
// 1. Constructor name must be constructor.
// 2. A class can contain only one constructor method.
// 3. Constructor executes automatically when using new.
// 4. Classes were introduced in ES6 (2015).
// 5. Class methods are generally stored on the prototype.
// ============================================================

class StudentClass {
  constructor(name, age, course) {
    // Initialize instance properties
    this.name = name;
    this.age = age;
    this.course = course;
  }

  // Instance method
  display() {
    console.log(this.name);
    console.log(this.age);
    console.log(this.course);
  }
}

const student1 = new StudentClass("Omkar", 22, "MERN"); // Create an instance of StudentClass. student1 is an object of StudentClass.

student1.display();

// Output:
// Omkar
// 22
// MERN

// ============================================================
// 6. PROTOTYPE AND PROTOTYPE CHAIN
// ============================================================
//
// Prototype:
// An object from which another object can inherit properties and methods.
//
// Prototype Chain:
// JavaScript searches an object first, then its prototype,
// then the next prototype until it finds the property or null.
//
// prototype:
// Property on constructor functions used by new instances.
//
// __proto__:
// Legacy accessor for an object's internal prototype.
//
// Object.getPrototypeOf():
// Returns the prototype of an object.
// ============================================================

function PrototypePerson(name) {
  this.name = name;
}
// Adding a method to the constructor's prototype
// This method is shared through the prototype by all instances.

PrototypePerson.prototype.greet = function () {
  console.log("Hello " + this.name);
};

const prototypePerson1 = new PrototypePerson("Omkar");
const prototypePerson2 = new PrototypePerson("Amit");

prototypePerson1.greet();
// Output: Hello Omkar

prototypePerson2.greet();
// Output: Hello Amit

// Both objects inherit greet() from the same prototype.
console.log(
  Object.getPrototypeOf(prototypePerson1) === PrototypePerson.prototype,
);
// Output: true

// Checking whether both instances share the same prototype
console.log(
  Object.getPrototypeOf(prototypePerson1) ===
    Object.getPrototypeOf(prototypePerson2),
);
// Output: true

// ============================================================
// 7. FOUR PILLARS OF OOP
// ============================================================
//
// 1. ENCAPSULATION
//    Bundling data and methods together and controlling access.
//
// 2. INHERITANCE
//    Reusing and extending parent class functionality.
//
// 3. POLYMORPHISM
//    Same interface or method name with different behaviors.
//
// 4. ABSTRACTION
//    Hiding implementation details and exposing essential
//    functionality.
// ============================================================

// ============================================================
// 7.1 ENCAPSULATION
// ============================================================
//
// Definition:
// Encapsulation combines properties and methods inside a class and controls access to its internal data.
//
// Advantages, Data protection, Controlled access, Validation, Maintainability.
//
// Ways to achieve encapsulation:
// 1. Classes, 2. Private fields (#), 3. Private methods (#), 4. Public methods, 5. Getters and setters.
//
// Public: Accessible from outside the class.
//
// Private: Declared using # and inaccessible directly from outside.
// ============================================================

class BankAccount {
  // Private property: Cannot be accessed directly outside.
  #balance = 1000;

  // Public property
  accountHolder = "Omkar";

  // Public method to deposit money
  deposit(amount) {
    // Validate the amount before updating balance
    if (amount > 0) {
      this.#balance += amount;

      console.log("Amount deposited:", amount);
    } else {
      console.log("Invalid deposit amount");
    }
  }

  // Public method to withdraw money
  withdraw(amount) {
    if (amount > 0 && amount <= this.#balance) {
      this.#balance -= amount;

      console.log("Amount withdrawn:", amount);
    } else {
      console.log("Insufficient balance or invalid amount");
    }
  }

  // Public method to access private balance
  getBalance() {
    return this.#balance;
  }
}

const account = new BankAccount();

account.deposit(500);
// Output: Amount deposited: 500

account.withdraw(200);
// Output: Amount withdrawn: 200

console.log(account.getBalance());
// Output: 1300

console.log(account.accountHolder);
// Output: Omkar

// Direct access to private fields is not allowed.
// console.log(account.#balance);
// Output: SyntaxError (private field is inaccessible)

// ============================================================
// 7.2 GETTERS AND SETTERS
// ============================================================
//
// Getter (get):
// Used to retrieve or read a property value.
//
// Setter (set):
// Used to update a property value.
//
// Advantages: Controlled property access, Data validation, Encapsulation, Custom logic while reading or updating.
//
// Important:
// Getter and setter are accessed like properties, not called like regular methods.
// ============================================================

class EmployeeSalary {
  constructor(salary) {
    this._salary = salary;
  }

  // Getter: Retrieves salary
  get salary() {
    return this._salary;
  }

  // Setter: Updates salary after validation
  set salary(value) {
    if (value > 0) {
      this._salary = value;
    } else {
      console.log("Salary must be positive");
    }
  }
}

const salaryEmployee = new EmployeeSalary(30000);

// Calling getter like a property
console.log(salaryEmployee.salary);
// Output: 30000

// Calling setter like a property
salaryEmployee.salary = 40000;

console.log(salaryEmployee.salary);
// Output: 40000

// Invalid salary
salaryEmployee.salary = -500;
// Output: Salary must be positive

// ============================================================
// 7.3 PRIVATE METHODS AND FIELDS
// ============================================================

// Private fields and methods use #.
// They can only be accessed within the declaring class's private scope.
// A private method can hide internal implementation logic.
// ============================================================

class PrivateExample {
  // Private field
  #password = "12345";

  // Private method
  #validatePassword() {
    return this.#password === "12345";
  }

  // Public method that accesses private members
  login() {
    if (this.#validatePassword()) {
      console.log("Login successful");
    } else {
      console.log("Login failed");
    }
  }
}

const privateObj = new PrivateExample();

privateObj.login();
// Output: Login successful

// privateObj.#validatePassword();
// Output: SyntaxError if accessed outside the class

// ============================================================
// 7.4 INHERITANCE
// ============================================================
//
// Definition:
// Inheritance allows one class to acquire properties and methods of another class.
//
// Parent Class:
// Class whose functionality is inherited.
//
// Child Class:
// Class that inherits functionality.
//
// extends:
// Establishes inheritance.
//
// super():
// Calls the parent class constructor.
//
// super.methodName():
// Calls a parent class method.
//
// Advantages: Code reusability, Less code duplication, Easy extension.
// ============================================================

// TYPE 1: SINGLE INHERITANCE
// One child class inherits one parent class.

class Animal {
  constructor(name) {
    this.name = name;
  }

  eat() {
    console.log(this.name + " is eating");
  }
}

class Dog extends Animal {
  bark() {
    console.log(this.name + " is barking");
  }
}

const dog = new Dog("Tommy");

dog.eat();
// Output: Tommy is eating

dog.bark();
// Output: Tommy is barking

// ============================================================
// SUPER() AND SUPER.METHOD()
// ============================================================
//
// super():
// Calls the parent class constructor.
//
// super.methodName():
// Calls a method from the parent class.
//
// Important:
// In a derived class constructor, super() must execute before accessing this.
// ============================================================

class Parent {
  constructor(name) {
    this.name = name;
  }

  display() {
    console.log("Parent method:", this.name);
  }
}

class Child extends Parent {
  constructor(name, age) {
    // Calls parent constructor
    super(name);

    // Initialize child property after super()
    this.age = age;
  }

  displayChild() {
    // Calls parent class method
    super.display();

    console.log("Child age:", this.age);
  }
}

const child = new Child("Omkar", 22);
child.displayChild();
// Output:
// Parent method: Omkar
// Child age: 22

// ============================================================
// TYPE 2: MULTILEVEL INHERITANCE
// ============================================================
//
// Definition:
// A class inherits from another derived class,
// creating a chain of inheritance.
//
// Grandparent -> Parent -> Child
// ============================================================

class Grandparent {
  house() {
    console.log("Grandparent owns a house");
  }
}

class ParentClass extends Grandparent {
  car() {
    console.log("Parent owns a car");
  }
}

class ChildClass extends ParentClass {
  bike() {
    console.log("Child owns a bike");
  }
}

const multilevelObj = new ChildClass();

multilevelObj.house();
multilevelObj.car();
multilevelObj.bike();

// Output:
// Grandparent owns a house
// Parent owns a car
// Child owns a bike

// ============================================================
// TYPE 3: HIERARCHICAL INHERITANCE
// ============================================================
//
// Definition:
// Multiple child classes inherit from one parent class.
//
//          Animal
//          /    \
//        Dog    Cat
// ============================================================

class AnimalParent {
  eat() {
    console.log("Animal is eating");
  }
}

class DogChild extends AnimalParent {
  bark() {
    console.log("Dog is barking");
  }
}

class CatChild extends AnimalParent {
  meow() {
    console.log("Cat is meowing");
  }
}

const dogChild = new DogChild();
const catChild = new CatChild();

dogChild.eat();
dogChild.bark();

catChild.eat();
catChild.meow();

// Output:
// Animal is eating
// Dog is barking
// Animal is eating
// Cat is meowing

// ============================================================
// TYPE 4: MULTIPLE INHERITANCE
// ============================================================
//
// Definition:
// One class inherits from multiple parent classes.
//
// JavaScript does NOT support multiple class inheritance directly using multiple extends.
//
// Alternative:
// Use mixins or composition to combine functionality.
// ============================================================

// ============================================================
// 7.5 POLYMORPHISM
// ============================================================
//
// Definition:
// Polymorphism means one interface or method name can have different behaviors depending on the object.
//
// Types:
// 1. Compile-time polymorphism.
// 2. Runtime polymorphism.
//
// JavaScript does not support traditional compile-time method overloading based on parameter signatures.
//
// Runtime polymorphism can be demonstrated using overriding.
// ============================================================

// METHOD OVERRIDING
//
// Definition:
// When a child class provides its own implementation of a method inherited from its parent class.
// Method Overriding is commonly used for runtime polymorphism.
// ============================================================

class AnimalSound {
  sound() {
    console.log("Animal makes sound");
  }
}

class DogSound extends AnimalSound {
  sound() {
    console.log("Dog barks");
  }
}

class CatSound extends AnimalSound {
  sound() {
    console.log("Cat meows");
  }
}

const dogSound = new DogSound();
const catSound = new CatSound();

dogSound.sound();
// Output: Dog barks

catSound.sound();
// Output: Cat meows

// DYNAMIC METHOD DISPATCH
// The method executed depends on the actual object type.

const animals = [new DogSound(), new CatSound()];

animals.forEach(function (animal) {
  animal.sound();
});

// Output:
// Dog barks
// Cat meows

// ============================================================
// METHOD OVERLOADING
// ============================================================
// Definition:
// Same method name with different parameter signatures.
// JavaScript does not support traditional method overloading.
//
// We can simulate it using:
// 1. Conditional statements.
// 2. Default parameters.
// 3. Rest parameters (...args).
// ============================================================

class Calculator {
  // Simulating overloading using optional parameters
  add(a, b, c) {
    if (c !== undefined) {
      return a + b + c;
    }

    return a + b;
  }
}

const calculator = new Calculator();

console.log(calculator.add(10, 20));
// Output: 30

console.log(calculator.add(10, 20, 30));
// Output: 60

// Simulating overloading using REST PARAMETERS
// ...args collects multiple arguments into an array.

class AdvancedCalculator {
  add(...args) {
    return args.reduce((total, value) => total + value, 0);
  }
}

const advancedCalc = new AdvancedCalculator();

console.log(advancedCalc.add(10, 20));
// Output: 30

console.log(advancedCalc.add(10, 20, 30, 40));
// Output: 100

// ============================================================
// DUCK TYPING
// ============================================================
//
// Definition:
// An object can be used based on the methods or properties it provides, rather than its declared class.
//
// Common idea:
// If an object has the required behavior, it can be used.
// ============================================================

function makeSound(animal) {
  // The function expects an object with a sound() method, regardless of its class. here, the function makeSound() expects an object with a sound() method.
  // It does not care about the actual type of the object. If the object has a sound() method, it can be used. here animal is a parameter that can be any object that has a sound() method. This is an example of duck typing in JavaScript.
  animal.sound();
}

const dogObject = {
  sound() {
    console.log("Dog barks");
  },
};

const catObject = {
  sound() {
    console.log("Cat meows");
  },
};

makeSound(dogObject);
// Output: Dog barks

makeSound(catObject);
// Output: Cat meows

// ============================================================
// 7.6 ABSTRACTION
// ============================================================
//
// Definition:
// Abstraction hides internal implementation details and exposes only essential functionality.
//
// Real-world example:
// ATM - User withdraws money without knowing the internal banking transaction implementation.
//
// JavaScript does not have a dedicated abstract class keyword.
// Abstraction can be implemented using:
// 1. Public methods. 2. Private methods. 3. Private fields. 4. Encapsulation.
// ============================================================

class ATM {
  // Public method exposed to the user
  withdraw(amount) {
    // Internal implementation is hidden
    this.#verifyAccount();

    this.#processTransaction(amount);
  }

  // Private method: Internal verification
  #verifyAccount() {
    console.log("Account verified");
  }
  // Private method: Internal transaction
  #processTransaction(amount) {
    console.log("Withdrawn amount:", amount);
  }
}

const atm = new ATM();
atm.withdraw(1000);
// Output:
// Account verified
// Withdrawn amount: 1000

// User only needs to call withdraw().
// Internal verification and processing remain hidden.

// ============================================================
// 8. STATIC METHODS AND STATIC PROPERTIES
// ============================================================
//
// Definition:
// Static members belong to the class itself, not to individual objects.
//
// static:
// Keyword used to define static methods and properties.
//
// Important:
// 1. Call using the class name.
// 2. No instance is required.
// 3. Static methods cannot directly access instance properties.
// 4. Useful for utility functions and shared information.
// ============================================================

class MathOperations {
  // Static property
  static applicationName = "OOP Calculator";

  // Static method
  static add(a, b) {
    return a + b;
  }

  static multiply(a, b) {
    return a * b;
  }
}

// Access static property using class name
console.log(MathOperations.applicationName);
// Output: OOP Calculator

// Call static method using class name
console.log(MathOperations.add(10, 20));
// Output: 30

console.log(MathOperations.multiply(5, 5));
// Output: 25

// Static methods are not directly available on instances.
const mathObj = new MathOperations();

// mathObj.add(10, 20);
// Output: TypeError

// ============================================================
// 9. GETTER AND SETTER
// ============================================================

// get: Retrieves a property value.
// set: Updates a property value.
// Getters and setters are accessed like properties.
// ============================================================

// ============================================================
// 10. PUBLIC AND PRIVATE MEMBERS
// ============================================================
//
// Public:
// Accessible inside and outside the class.
//
// Private:
// Declared using # and accessible only within the declaring class's private scope.
//
// Note:
// _property is only a naming convention, not true privacy.
// ============================================================

class AccessExample {
  // Public property
  name = "Omkar";

  // Private property
  #salary = 30000;

  // Public method
  getSalary() {
    return this.#salary;
  }
}

const accessObj = new AccessExample();

console.log(accessObj.name);
// Output: Omkar

console.log(accessObj.getSalary());
// Output: 30000

// ============================================================
// 11. COMPOSITION
// ============================================================
//
// Definition:
// Composition combines smaller objects or reusable functionalities to build a larger object.
// It is an alternative to inheritance.
//
// Inheritance = IS-A relationship.
// Composition = Often HAS-A relationship.
//
// Advantage:
// Flexible and reusable code with less dependency on deep class hierarchies.
// ============================================================

const canWalk = {
  walk() {
    console.log("Person is walking");
  },
};

const canEat = {
  eat() {
    console.log("Person is eating");
  },
};

const canSpeak = {
  //here const canspeak= {} is an object literal that contains a method speak(). This object can be used to add speaking behavior to other objects through composition.
  speak() {
    console.log("Person is speaking");
  },
};

// Combining reusable behaviors using object spread
const personComposition = {
  name: "Omkar",

  ...canWalk,
  ...canEat,
  ...canSpeak,
};

personComposition.walk();
// Output: Person is walking

personComposition.eat();
// Output: Person is eating

personComposition.speak();
// Output: Person is speaking

// ============================================================
// 12. MIXINS
// ============================================================
//
// Definition:
// A mixin is a technique for sharing reusable methods between different objects or classes.
// JavaScript does not have a dedicated mixin keyword.
//
// Object.assign() can copy mixin methods onto a prototype.
// ============================================================

const canFly = {
  fly() {
    console.log("Flying");
  },
};

const canSwim = {
  swim() {
    console.log("Swimming");
  },
};

class Duck {
  quack() {
    console.log("Quacking");
  }
}

// Add reusable mixin functionality to Duck prototype
Object.assign(Duck.prototype, canFly, canSwim);

const duck = new Duck();

duck.quack();
// Output: Quacking

duck.fly();
// Output: Flying

duck.swim();
// Output: Swimming

// ============================================================
// 13. INSTANCEOF OPERATOR
// ============================================================
//
// Definition:
// instanceof checks whether a constructor's prototype exists in an object's prototype chain.
//
// Syntax:
// object instanceof ClassName
// ============================================================

class Vehicle {}

class Bike extends Vehicle {}

const bike = new Bike();

console.log(bike instanceof Bike);
// Output: true

console.log(bike instanceof Vehicle);
// Output: true

console.log(bike instanceof Object);
// Output: true

// ============================================================
// 14. OBJECT DESTRUCTURING
// ============================================================
//
// Definition: Extracts properties from an object into variables.
// It is a JavaScript object-handling feature, not one of the four OOP pillars.
// ============================================================

const employeeData = {
  name: "Omkar",
  age: 25,
  salary: 40000,
};

// Extract properties into variables
const { name, age, salary } = employeeData;

console.log(name);
// Output: Omkar

console.log(age);
// Output: 25

console.log(salary);
// Output: 40000

// ============================================================
// 15. OBJECT.FREEZE()
// ============================================================
//
// Definition:
// Prevents adding, deleting, or modifying existing
// own properties of an object.
//
// Important:
// Object.freeze() is shallow by default.
// Nested objects are not automatically frozen.
// ============================================================

const freezeObject = {
  name: "Omkar",
  age: 25,
};

// Freeze the object
Object.freeze(freezeObject);

// Existing property cannot be modified
freezeObject.name = "Amit";

// New property cannot be added
freezeObject.city = "Pune";

// Property cannot be deleted
delete freezeObject.age;

console.log(freezeObject);
// Output: { name: "Omkar", age: 25 }

// ============================================================
// 16. OBJECT.SEAL()
// ============================================================
//
// Definition:
// Prevents adding or deleting properties.
//
// Existing writable properties can still be modified.
//
// Important:
// Object.seal() is also shallow.
// ============================================================

const sealObject = {
  name: "Omkar",
  age: 25,
};

// Seal the object
Object.seal(sealObject);

// Existing writable property can be updated
sealObject.name = "Amit";

// New property cannot be added
sealObject.city = "Pune";

// Existing property cannot be deleted
delete sealObject.age;

console.log(sealObject);
// Output: { name: "Amit", age: 25 }

// ============================================================
// 17. SHALLOW COPY
// ============================================================
//
// Definition:
// Creates a new top-level object, but nested objects continue to share their references.
//
// Methods:
// 1. Spread operator (...)
// 2. Object.assign()
//
// Changing nested data in the copy can affect original.
// ============================================================

const originalObject = {
  name: "Omkar",

  address: {
    city: "Pune",
  },
};

// Shallow copy using spread operator
const shallowCopy = { ...originalObject };

// Modifying nested object
shallowCopy.address.city = "Mumbai";

console.log(originalObject.address.city);
// Output: Mumbai
console.log(shallowCopy.address.city);
// Output: Mumbai
// Both objects share the same nested address object.

// ============================================================
// 18. DEEP COPY
// ============================================================
//
// Definition:
// Creates an independent copy of nested data.
//
// structuredClone():
// Built-in modern JavaScript deep-cloning method.
// Supports many common JavaScript data types, but cannot clone functions and some other values.
// ============================================================

const originalDeepObject = {
  name: "Omkar",

  address: {
    city: "Pune",
  },
};

// Deep copy using structuredClone()
const deepCopy = structuredClone(originalDeepObject);

// Modify copied nested property
deepCopy.address.city = "Mumbai";

console.log(originalDeepObject.address.city);
// Output: Pune

console.log(deepCopy.address.city);
// Output: Mumbai
// Original object remains unchanged.

// ============================================================
// 19. OBJECT REFERENCE
// ============================================================
//
// Definition:
// Objects are reference types.
// Assigning one object variable to another copies the reference, not the actual object.
// Both variables point to the same object.
// ============================================================

const referenceObj1 = {
  name: "Omkar",
};

// Copying object reference
const referenceObj2 = referenceObj1;

// Modifying through second reference
referenceObj2.name = "Amit";

console.log(referenceObj1.name);
// Output: Amit

// ============================================================
// 20. == VS ===
// ============================================================
//
// == : Loose equality; performs type conversion when necessary.
// ===: Strict equality; compares without type conversion.
// ============================================================

console.log(5 == "5");
// Output: true

console.log(5 === "5");
// Output: false

// ============================================================
// 21. CLASS VS CONSTRUCTOR FUNCTION
// ============================================================
//
// Constructor Function:
// Traditional way to create multiple objects.
//
// Class:
// ES6 syntax for defining constructors and methods.
//
// Both use JavaScript's prototype-based object model.
//
// Important differences:
// 1. Class must be called with new.
// 2. Constructor functions can be called without new.
// 3. Class bodies execute in strict mode.
// 4. Class declarations are not hoisted like function declarations.
// 5. Class methods are non-enumerable by default on the prototype.
// ============================================================

// Constructor Function
function OldStylePerson(name) {
  this.name = name;
}

const oldPerson = new OldStylePerson("Omkar");

console.log(oldPerson.name);
// Output: Omkar

// ES6 Class
class ModernPerson {
  constructor(name) {
    this.name = name;
  }
}

const modernPerson = new ModernPerson("Amit"); // modernPerson is an instance of ModernPerson class. i.e. modernPerson is an object of ModernPerson class.
console.log(modernPerson.name);
// Output: Amit

// ============================================================
// 22. COMPLETE FOUR PILLARS QUICK REVISION
// ============================================================
//
// ENCAPSULATION:
// Combining data and methods and controlling access.
// Example: BankAccount with private balance.
//
// INHERITANCE:
// Child class reuses parent class functionality.
// Example: Dog extends Animal.
//
// POLYMORPHISM:
// Same method behaves differently for different objects.
// Example: Dog.sound() and Cat.sound().
//
// ABSTRACTION:
// Hides internal implementation and exposes essential methods.
// Example: ATM.withdraw() hides internal verification.
// ============================================================
