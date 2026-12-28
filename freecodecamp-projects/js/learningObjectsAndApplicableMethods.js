/*This is my cheatsheet/note for every methods that can be use on JS objects*/

/*==============================================================================================

What are JavaScript Objects?

Objects are variables that can store both values and functions.
Values are stored as key:value pairs called properties.
Functions are stored as key:function() pairs called methods. 

==============================================================================================*/

// How to Create a JavaScript Object

// 1. Object literal
const person = {
  firstName: "John",
  lastName: "Doe",
  age: 50,
  eyeColor: "blue"
};

const emtyObject = {}; // empty object

// 2. Using the JavaScript keyword new
const person2 = new Object({
  firstName: "John",
  lastName: "Doe",
  age: 50,
  eyeColor: "blue"
});

// Object Properties

// Dot notation
person.firstName; // John

// Bracket notation
person["firstName"]; // John

/*==============================================================================================

JavaScript Object Methods

Objects can also have methods.
Object methods are actions that can be performed on objects.
Object methods are function definitions stored as property values:

==============================================================================================*/

// Reading keys, Values, and entries of an object

// 1. Object.keys() - Returns an array of the object's own enumerable property names(keys).
const listOfKeys = Object.keys(person); // ["firstName", "lastName", "age", "eyeColor"]

// 2. Object.values() - Returns an array of the object's own enumerable property values.
const listOfValues = Object.values(person); // ["John", "Doe", 50, "blue"]

// 3. Object.entries() - Returns an array of the object's own enumerable property [key, value] pairs.
const listOfEntries = Object.entries(person); // [["firstName", "John"], ["lastName", "Doe"], ["age", 50], ["eyeColor", "blue"]]

// 4. Object.fromEntries() - Returns a new object from an array of [key, value] pairs.
const newObject = Object.fromEntries(listOfEntries); // {firstName: "John", lastName: "Doe", age: 50, eyeColor: "blue"}

// 5. Object.groupBy() - Groups elements of an iterable into an object based on a callback's return value.
const inventory = [
  { name: "apples", type: "fruit", quantity: 5 },
  { name: "bananas", type: "fruit", quantity: 0 },
  { name: "carrots", type: "vegetable", quantity: 10 },
  { name: "broccoli", type: "vegetable", quantity: 3 }
];

const groupedByType = Object.groupBy(inventory, (item) => item.type); 
/* 
{ 
    fruit: [
        { name: "apples", type: "fruit", quantity: 5 }, 
        { name: "bananas", type: "fruit", quantity: 0 }
    ], 
    vegetable: [
        { name: "carrots", type: "vegetable", quantity: 10 }, 
        { name: "broccoli", type: "vegetable", quantity: 3 }
    ] 
}
*/

// Copying, Merging & Creating Objects

// 1. Object.assign() - Copies the values of all enumerable own properties from one or more source objects to a target object.

const defaultSettings = {
  theme: "light",
  notifications: true,
  fontSize: 14
};

const userPreferences = {
  theme: "dark",
  fontSize: 16
};

// Merges into an empty object {} so defaultSettings is not mutated
const finalSettings = Object.assign({}, defaultSettings, userPreferences);

console.log(finalSettings);
// Output: { theme: "dark", notifications: true, fontSize: 16 }
