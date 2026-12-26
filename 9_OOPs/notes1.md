Imterview questions-

1.Do Javascript have classes?
Yes! JavaScript does have classes. Classes were introduced in ES6 (ECMAScript 2015).
However, JavaScript is promarily prototype-based language and its classes are act as syntactic sugar over existing prototype-based inheritance mechanism of it, so this is not a traditional class-based language like Java or C++. JavaScript classes provide a cleaner, simpler syntax for working with objects and prototypes.

2.Is JavaScript an Object-Oriented Language?
->Yes. JavaScript supports object-oriented programming through objects, constructor functions, prototypes, and ES6 classes. However, JavaScript uses a prototype-based inheritance model rather than the traditional class-based inheritance model used by languages such as Java.

OOPs (Object-Oriented Programming)-->
It allows us to organize code using objects, properties, methods, classes, and inheritance.
It is a programming approach where we organize programs around objects rather than only functions.
An object contains: 1. Properties – Data or characteristics. 2. Methods – Functions or behaviors.

Additional JavaScript OOP Interview Questions & Answers
[other major concepts are covered in oops_conceppt.js file, please refer those]

Q1. Are JavaScript classes hoisted?
Class declarations are hoisted, but they cannot be accessed before their declaration. They remain in the Temporal Dead Zone (TDZ) until the declaration is evaluated.

Q2. Are JavaScript classes strict by default?
Yes. All code inside JavaScript class bodies executes in strict mode automatically, even if strict mode is not explicitly enabled.

Q3. Can a class extend another class and built-in objects?
Yes. A class can extend built-in classes such as Array, Error and Map. This allows developers to customize their behavior.

Q4. What is a derived class?
A derived class is a child class that inherits from another class using the extends keyword.

Q5. What is a base class?
A base class is a parent class whose properties and methods can be inherited by other classes.

Q6. What is the difference between own properties and inherited properties?
Own properties belong directly to an object.
Inherited properties are accessed through its prototype chain.

Q7. What is property shadowing?
Property shadowing occurs when an object defines a property with the same name as a property available in its prototype. The object's own property takes precedence.

Q8. What is the difference between Object.keys() and for...in?
Object.keys() returns an array of an object's own enumerable property names.
for...in iterates over enumerable string properties, including inherited ones.

Q9. What is the difference between Object.hasOwn() and in?
Object.hasOwn() checks whether a property belongs directly to an object.
in checks whether a property exists either directly or through the prototype chain.

Q10. What are enumerable properties?
Enumerable properties are properties that can appear during certain iterations, such as for...in and Object.keys() for own enumerable properties.

Q11. What is property descriptor in JavaScript?
A property descriptor defines the characteristics of an object property, such as whether it is writable, enumerable and configurable.

Q12. What is the difference between writable and configurable?
writable determines whether a property's value can be changed.
configurable determines whether a property can be deleted or its descriptor attributes changed.

Q13. What is an accessor property?
An accessor property uses getter and setter functions to control how a value is retrieved or updated.

Q14. Can a class have properties without a constructor?
Yes. JavaScript classes support public and private fields declared directly inside the class without defining a constructor.

Q15. What are instance fields?
Instance fields are properties that belong to individual class objects. Each instance gets its own field values.

Q16. What are class fields?
Class fields are properties declared directly inside a class. They can be public or private and can also be static.

Q17. What is a static block in JavaScript?
A static initialization block is a block inside a class that executes once when the class is initialized. It is useful for initializing static properties or performing complex static setup.

Q18. What is a computed property name?
A computed property name allows a property name to be determined dynamically using an expression.

Q19. What is the difference between object equality and object identity?
Object identity checks whether two references point to the same object in memory. Two objects with identical properties are still considered different objects if they were created separately.

Q20. Why does comparing two objects using === usually return false?
Because objects are compared by reference, not by their contents. Two separately created objects are different references, even if their properties are identical.

Q21. What is object destructuring?
Object destructuring is a JavaScript feature that extracts properties from an object and assigns them to variables. It makes accessing object data shorter and easier.

Q22. What is the difference between copying an object and referencing an object?
Copying creates a new object, while referencing assigns another variable to the same object. Changes through either reference affect the same object.

Q23. What is the difference between Object.assign() and object spread?
Both can create shallow copies or combine objects. Object.assign() modifies its target object, whereas object spread creates a new object when used in an object literal.

Q24. Can private fields be inherited in JavaScript?
Private fields are not directly accessible by child classes. However, methods inherited from the parent class can access the parent's private fields through the parent instance.
Q25. Can a child class access a parent's private method?
No. Private methods are accessible only within the class where they are declared. A child class cannot directly call them.

Q26. Can a static method access instance properties?
Not directly. A static method does not automatically receive an instance as this. It needs an object reference to access instance properties.

Q27. Can we create an object from an abstract class in JavaScript?
JavaScript has no native abstract class feature. Developers can simulate abstract classes by throwing errors from the base class constructor or methods to prevent incomplete implementations.

Q28. What is the difference between method overriding and method hiding?
Overriding means a child class provides a new implementation of an inherited instance method. Method hiding generally refers to a child class defining a static method with the same name as a parent static method.

Q29. What is a constructor function?
A constructor function is a regular function conventionally used with new to create and initialize objects. It was widely used before ES6 classes were introduced.

Q30. What happens when an object property is not found?
JavaScript searches the object's prototype chain. If the property is not found anywhere, the result is undefined.

Q31. What is delegation in JavaScript?
Delegation is a mechanism where an object relies on another object, usually its prototype, to provide functionality instead of defining every method itself.

Q32. What is the difference between Object.getPrototypeOf() and Object.setPrototypeOf()?
Object.getPrototypeOf() retrieves an object's prototype.
Object.setPrototypeOf() changes an object's prototype.

Q33. Why should changing an object's prototype be avoided frequently?
Changing prototypes dynamically can negatively affect JavaScript engine optimizations and application performance. It is generally better to establish the prototype during object creation.

Q34. What is the difference between delete and setting a property to null?
delete removes a property from an object.
Setting a property to null keeps the property but assigns it an empty value.

Q35. What is the difference between null and undefined in object properties?
undefined usually means a property has not been assigned a value.
null represents an intentionally empty or absent value.

Q36. What is a sealed object?
A sealed object cannot have properties added or deleted, but existing writable properties can still be modified.

Q37. What is a frozen object?
A frozen object cannot have its own properties added, removed or modified. However, nested objects are not automatically frozen.

Q38. What is the difference between an iterable and an iterator?
An iterable is an object that provides an iterator through Symbol.iterator.
An iterator is an object that provides a next() method to return values one by one.

Q39. What is Symbol in JavaScript objects?
Symbol is a primitive data type used to create unique property keys. It helps avoid property-name conflicts when multiple parts of an application add properties to the same object.

Q40. What is the purpose of Symbol.iterator?
Symbol.iterator defines the default iteration behavior of an object. It allows objects to work with constructs such as for...of.
