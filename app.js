// Task 1
var variable=10;
let vari=20;
const vary=0;
console.log(variable);
console.log(vari);
console.log(vary);

// Task 2
function myfunc(){
    var myVar=10;
    let myVari=20;
    const myVary=0;
}
myfunc()
// console.log(myVar);
// console.log(myVari);
// console.log(myVary);
// // variable can't be consoled outside the function.

// task 3
if(true){
    var declare="var declared inside"
    let decLare="let declared inside"
    const deClare="const declared inside"
}
console.log(declare);
// // both let and const have block scope so can't be accessed outside.
// console.log(decLare);
// console.log(deClare);

// task 4
console.log(x);
var x =10;
// value i get is undefined

// task 5
// console.log(a);
// let a =10;

// console.log(b);
// const b =10;
// // Uncaught ReferenceError: Cannot access 'a' before initialization

// task 6
var c =10;
var c =20;
// let d =10;
// let d =20;
// // Cannot redeclare block-scoped variable 'd'
// const e=10;
// const e=20;
// // Cannot redeclare block-scoped variable 'e'

// task 7
var c =10;
 c =20;
let d =10;
 d =20;
// const e=10;
//  e=20;
//  TypeError: Assignment to constant variable.
console.log(c);
console.log(d);
// console.log(e);

//task 8
// Temporal Dead Zone
//   console.log(a); // ReferenceError: Cannot access 'a' before initialization
//   let a = "TMD Let";



//   console.log(b); //  ReferenceError
//   const b = "TMD Const";
//let and const cant be used before initialization 

// task 9
// var :function-scoped 

function myNewFunc() {
  if (true) {
    var count = 0; // function-scoped
  }
  console.log("Counter is:", count); //  accessible here
}
myNewFunc();
// var can not be accessed outside the function

// let : block-scoped, mostly used for loops and reassignable variables.

if (true) {
  let message = " I am inside the block!";
  console.log("Inside block:", message); //  works
}
// console.log("Outside block:", message); // ReferenceError

// const : block-scoped, perfect for constants and objects that shouldn’t be reassigned.
const name = "Urooj";
console.log("My name is:", name);
// Trying to reassign will cause an error for example name = "Fatima"; // TypeError: Assignment to constant variable

// task 10
var first= "Urooj"
var last="Fatima"
var full= `${first} ${last}`
console.log(full);

// task 11
var address= `XYZ street,
              Brooklyn bridge
              NYC, USA`
console.log(address);

// task 12
var num1=5;
var num2=10;
var result = `The Sum of ${num1} and ${num2} is ${num1 + num2} `
console.log(result);

// 13
function multiply(num1, num2) {
  return num1 * num2;
}
let a = 4;
let b = 10;
let result1 = `The product of ${a} and ${b} is ${multiply(a, b)}`;

console.log(result1);

// 14
function myTag(strings, ...values) {
  console.log("Strings:", strings);   // array of string parts
  console.log("Values:", values);     // array of values (interpolations)
}
let mYname = "Urooj";
let age = 25;
myTag`My name is ${mYname} and I am ${age} years old.`;

// 15
function upperTag(strings, ...values) {
  let result2 = "";
  strings.forEach((str, i) => {
    result2 += str + (values[i] !== undefined ? values[i] : "");
  });
  return result2.toUpperCase();
}
let myName = "Urooj";
let myAge = 25;
let formatted = upperTag`My name is ${name} and I am ${age} years old.`;

console.log(formatted);

//  16
var now=new Date();
var currentHour= now.getHours()
console.log(currentHour);

var tempResult= `Good ${currentHour < 12? "Morning" : "Afternoon" }! The time is ${currentHour} `
console.log(tempResult);

// 17
var arr1=['bag','shoes', 'heels','makeup']
let listItems = arr1.map(item => `<li>${item }</li>`).join("");
let htmlList = `<ul>${listItems} </ul>`;
console.log(htmlList);

// 18
let str = `This string includes a backtick: \``;
console.log(str);

// 19
let table = `
  <table border="1">
    <tr>
      <td>${`Row 1, Col 1`}</td>
      <td>${`Row 1, Col 2`}</td>
    </tr>
    <tr>
      <td>${`Row 2, Col 1`}</td>
      <td>${`Row 2, Col 2`}</td>
    </tr>
  </table>
`;

console.log(table);
document.write(table);

// 20
var age1 = 25
var canVote= age1 >=18? "Yes": "No";
console.log(canVote);

// // 21
var number = 20
var evenOrOdd= number%2==0? "Even": "Odd";
console.log(evenOrOdd);

// 22
var score = 72;
var grade = score >= 90 ? "A" :
            score >= 80 ? "B" :
            score >= 70 ? "C" :
            score >= 60 ? "D" : "F";

console.log("Score:", score, "Grade:", grade);

// 23
var isLoggedIn = true
var statusMsg = isLoggedIn == true? "Welcom Back" : "Please log in"
console.log(statusMsg);

// 24
var isMember=true
var purchaseAmount =500
var discount= isMember==true && purchaseAmount >100?  purchaseAmount*0.01 : "0"
console.log("Discount:" , discount);

// 25
function maxValue(a,b){
var result=   Math.max(a,b)
  return result
}
console.log(maxValue(15,8));

// 26
function greet(name){
  var reply= (name)? `Hello ${name}!`: "Hello guest!"
   return reply
  }
console.log(greet("alice"));
console.log(greet(""));
console.log(greet());

// 27
var arr2=[1,2,3,4,5,6]
var mapEvenOdd= arr2.map(num3 => (num3 % 2 ===0)? num3*2 : num3*3)
console.log(mapEvenOdd);

// 28
var arr3=['aaaaa','bb','ccccc','d','ee']
var filteredArr= arr3.filter(stn => (stn.length >3))
console.log(filteredArr);

// 29
var arr4=['aaaaa','bb','ccccc','d','ee']
var copiedArr4= [...arr4]
console.log(arr4);
console.log(copiedArr4);

// 30
var array5=['a','bb','ccc','ddd']
var array6=['1','22','333','444']
var mergedArray =[...array5,...array6]
console.log(mergedArray);

// 31
var arrayNumbers=['1','22','333','444']
var updatedArray=['Hello',...arrayNumbers,"there"]
console.log(updatedArray);

// 32
var originalObject={city: "Karachi", country : "Pakistan"}
var copiedObject={...originalObject}
console.log(originalObject);
console.log(copiedObject);
console.log(originalObject===copiedObject);

// 33
let obj1 = { city: "Karachi", country: "Pakistan" };
let obj2 = { city: "Lahore", population: "12M" };

let merged = { ...obj1, ...obj2 };

console.log(merged);

// 34
var user = {
  name: "Urooj",
  age: 25,
  email: "urooj@example.com"
};
var updatedUser = {
  ...user,
  email: "urooj.new@example.com", 
  address: "Karachi, Pakistan"    }

console.log(updatedUser);

// 35
function mySum(a,b,c){
  return a+b+c
}
var arrNum=[1,2,3]
console.log(mySum(...arrNum));

// 36
function combineArrays(...arrays) {
  return [].concat(...arrays);
}

let arrr1 = [1, 2];
let arrr2 = [3, 4];
let arrr3 = [5, 6];

let resultss = combineArrays(arrr1, arrr2, arrr3);
console.log(resultss);

// 37
function multiply(numb1, ...numb2){
  return numb2.map(num => numb1* num);
}

console.log(multiply(2, 3, 4, 5));  
console.log(multiply(10, 1, 2, 3)); 

// 38
var nestedArray= [[1,2,3],[4,5,6],[7,8,9]]
var spreadNested=[...nestedArray]
spreadNested[0][0] = 10;
spreadNested[1].push(100);

console.log("Original Array:", nestedArray);
console.log("Copied Array:", spreadNested);

// 39
function newSum(...anyNum){
  return anyNum.reduce((total, num) => total + num, 0);
}
console.log(newSum(1,2,3));
console.log(newSum(4,4,4,4));

// 40
function average(...numbers) {
  if (numbers.length === 0) return 0;

  let total = 0;
  numbers.map(num => total += num); 
  return total / numbers.length;
}
console.log(average(1, 2, 3));        
console.log(average(4, 6, 8, 10));    
console.log(average(10));             
console.log(average());               

// 41
var arraryNum=[1,2,3,4,5]
var [firstt, ...rest]=arraryNum
console.log("First: ", firstt);
console.log("Rest: ", rest);

// 42
var arrayColors=[10,20,30,40,50]
var [,,...remainingColors]=arrayColors
console.log("Array Color:" , arrayColors);
console.log("Remaining Color:" , remainingColors);

// 43
var userObj = {
  names: "Urooj",
  age: 25,
  email: "urooj@example.com",
  address : "Karachi"
};
var { names, email, ...rest } = userObj;

console.log("Name:", names);     
console.log("Email:", email);  
console.log("Rest:", rest);

// 44
var profile = {
  
  namess: "Urooj",
  grade: "A",
   info : {
  age: 25,
  major : "CS" }
};
var { id, namess, grade, info } = profile;
var { major, ...infoRest } = info;
var rest = { grade, info: infoRest };
// var {id, namess, info: {major,...infoRest}, ...rest}=student 
console.log("Name:", namess);     
console.log("ID:", id);  
console.log("Major:", major);
console.log("Rest:", rest);

// 45
function filterEven(...numbers) {
  return numbers.filter(num => num % 2 === 0);
}
console.log(filterEven(1, 2, 3, 4, 5, 6));   
console.log(filterEven(10, 15, 20, 25));    
console.log(filterEven(7, 9, 11));          
console.log(filterEven(8, 12, 14, 17));     

// 46
function combineAndSort(...arrays) {
  const combined = [].concat(...arrays);
  return combined.sort((a, b) => a - b);
}

console.log(combineAndSort([3, 1, 4], [9, 2], [8, 5])); 

console.log(combineAndSort([10, 50], [20, 5], [100])); 
console.log(combineAndSort([7, 9], [11, 1], [6])); 

// 47
var arrayFruits=['apple','banana','cherry']
var [firstFruit, secFruit, thirdFruit]=arrayFruits
console.log("First Fruit: ", firstFruit);
console.log("Second Fruit: ", secFruit);
console.log("Third Fruit: ", thirdFruit);

// 48
var arrayCLr=['red','blue','black','yellow']
var[primaryColr,, trtiaryClr,]=arrayCLr
console.log("Primary CLr:", primaryColr);
console.log('Tertiary Clr:', trtiaryClr);

// 49
var arrn=[1,2,3,4,5]
var [firstele,...rest]=arrn
console.log("First Ele:", firstele);
console.log("Rest:", rest);

// 50
const person = {
  namessss: "Urooj",
  agess: 25,
  cityss: "Karachi"
};
const { namessss, agess, cityss } = person;
console.log("Name:", namessss);
console.log("Age:", agess);    
console.log("City:", cityss);  

// 51
var cars = {
  make: "Honda",
  model: 27,
  year: "2017"
};
var { make: carMake, model: carModel, year: carYear } = cars;
console.log("Car Make:", carMake);
console.log("Car Model:", carModel);    
console.log("Car Year:", carYear);  

// 52
const settings = {
  theme: "Dark"
};
const { theme, language = "English" } = settings;
console.log("Theme:", theme);       
console.log("Language:", language); 

// 53
const nestArray = [[1, 2], [3, 4], [5, 6]];
const [[m], [n], [o]] = nestArray;
console.log("a:", m); 
console.log("b:", n); 
console.log("c:", o); 

// 54
var student = {
  useRnamess: "Urooj",
   details : {
  email: "xyz@gmail",
  addresses : "karachi" }
};
var{ useRnamess: userName, details:{email: emaIl, addresses: aDD}}=student 
console.log("Name:", userName);     
console.log("address:", aDD);
console.log("Email:", emaIl);

// 55
const data = {
  Myid: 101,
  info: [
    { MyyName: "Alice" },
    { MYage: 25 }
  ]
};
const { 
  Myid, 
  info: [ { MyyName }, { MYage } ] 
} = data;
console.log("MyID:", Myid);     
console.log("MyyName:", MyyName); 
console.log("MYAge:", MYage);   

// 56
function printCoordinates([x,y]) {
console.log(x);
console.log(y);
}
printCoordinates([5,6])
printCoordinates([50,60])

// 57
function displayUser({name,agez}){
  console.log(name);
  console.log(agez);
}
displayUser({name: 'Urooj', agez: 25})

// 58
var book={
title : "Forty rules of love",
author: "Elif Shafak",
year: 2008
};
var propArr=Object.keys(book);
console.log(propArr);

// 59
var stud={
namey : "Aliza",
agey: "14",
grades: 8,
school: "beaconhouse"
};
var propertyArr=Object.keys(stud);
var propertyArrLenght=Object.keys(stud).length;
console.log(propertyArr);
console.log(propertyArrLenght);

// 60
const product = {
  name: "Chocolate Cake",
  price: 500,
  category: "Bakery"
};
const keys = Object.keys(product);
keys.forEach(key => {
  console.log(key + ":", product[key]);
});

// 61
const movie = {
  title: "Inception",
  director: "Christopher Nolan",
  year: 2010,
  genre: "Science Fiction"
};
const values = Object.values(movie);
console.log(values);

// 62
const scores = {
  math: 85,
  science: 90,
  english: 78
};
const value = Object.values(scores);
const total = value.reduce((sum, val) => sum + val, 0);
console.log("Total Score:", total);

// 63
const userr = {
  username: "urooj25",
  email: "urooj@example.com",
  location: "Karachi"
};
const valuess = Object.values(userr);
valuess.forEach(value => {
  console.log(value);
});

// 64
const carz = {
  make: "Toyota",
  model: "Corolla",
  year: 2022
};
const entries = Object.entries(carz);
console.log(entries);

// 65
const person1 = {
  firstName: "Urooj",
  lastName: "Fatima",
  age: 25
};
const entries1 = Object.entries(person1);
console.log(entries1);

// 66
const settings1 = {
  theme: "dark",
  notifications: true,
  privacy: "high"
};
const entries2 = Object.entries(settings1);
entries2.forEach(([key, value]) => {
  console.log(`${key}: ${value}`);
});

// 67
const inventory = {
  apples: 5,
  bananas: 12,
  oranges: 8,
  grapes: 15
};
const result6 = Object.keys(inventory).filter(key => inventory[key] > 10);
console.log(result6);

// 68
const temperatures = {
  morning: 20,
  afternoon: 28,
  evening: 22
};
const fahrenheitEntries = Object.entries(temperatures).map(([key, value]) => {
  const fahrenheit = (value * 9/5) + 32; // C → F formula
  return [key, fahrenheit];
});
const fahrenheitTemperatures = Object.fromEntries(fahrenheitEntries);
console.log(fahrenheitTemperatures);

// 69
// Create an object
const roles = {
  admin: "Alice",
  editor: "Bob",
  viewer: "Charlie"
};

// Get key-value pairs and swap them
const swappedEntries = Object.entries(roles).map(([key, value]) => [value, key]);

// Convert back to object
const swappedRoles = Object.fromEntries(swappedEntries);

// Log the new object
console.log(swappedRoles);

// 70
// Array from 1 to 10
const numbers = [1,2,3,4,5,6,7,8,9,10];

// Higher-order function
function filterAndMap(arr, filterFn, mapFn) {
  return arr.filter(filterFn).map(mapFn);
}

// Use it: filter out even numbers, then square the remaining
const result7 = filterAndMap(
  numbers,
  num => num % 2 !== 0,   
  num => num * num       
);

console.log(result7);

// 71
// Array of words
const words = ["apple", "banana", "cherry", "date"];

// Higher-order function
function sortAndReduce(arr, sortFn, reduceFn) {
  return arr.sort(sortFn).reduce(reduceFn);
}

// Use it: sort alphabetically and concatenate into one string
const result8 = sortAndReduce(
  words,
  (a, b) => a.localeCompare(b),     
  (acc, word) => acc + word         
);

console.log(result8);

// 73
// Function that takes a name and a callback
function greet(name, callback) {
  const message = `Hello, ${name}!`;
  callback(message);  // call the callback with the message
}

// Callback function
function printGreeting(msg) {
  console.log(msg);
}

// Call greet with a name and the callback
greet("Urooj", printGreeting);

// 74
// Function that simulates fetching data
function fetchData(callback) {
  console.log("Fetching data...");

  // Simulate server delay
  setTimeout(() => {
    const data = { id: 1, name: "Urooj", role: "Developer" };
    callback(data); // call the callback with data
  }, 2000); // 2-second delay
}

// Callback function
function displayData(data) {
  console.log("Data received:", data);
}

// Call fetchData with the callback
fetchData(displayData);

// 75
// Arrow function version
const add = (a, b) => a + b;

// Call and log result
console.log(add(3, 5));

// 76
// Array of numbers
const numbersz = [1, 2, 3, 4, 5];

// Use map + arrow function to square each number
const squared = numbersz.map(num => num * num);

// Log the new array
console.log(squared);

// 77
// Outer function
function outer() {
  let x = 42; // variable declared in outer scope

  // Inner function
  function inner() {
    console.log(x); // inner can access outer's variable
  }

  // Call inner from within outer
  inner();
}

// Call outer function
outer();

// 78
// Function that creates a counter
function createCounter() {
  let count = 0; // private variable

  // Return an inner function (closure)
  return function() {
    count++;
    console.log(count);
  };
}

// Create two independent counters
const counter1 = createCounter();
const counter2 = createCounter();

// Demonstrate independent state
counter1(); // 1
counter1(); // 2
counter2(); // 1
counter1(); // 3
counter2(); // 2

// 79
// Function with default parameter
function greet(name, message = "Hello") {
  console.log(`${message}, ${name}!`);
}

// Call with both arguments
greet("Urooj", "Good Morning");

// Call with only name (uses default message)
greet("Urooj");

// 80
// Function with default parameters
function calculateArea(width = 10, height = 5) {
  return width * height;
}

// Call with arguments
console.log(calculateArea(20, 15)); // 300

// Call without arguments (uses defaults)
console.log(calculateArea()); // 50

// 81
// Array of words
const wordz = ["apple", "banana", "cherry"];

// Convert each word to uppercase using map
const uppercased = wordz.map(word => word.toUpperCase());

// Log the new array
console.log(uppercased);

// 85
// Array of numbers
const numers = [1, 2, 3, 4, 5];

// Use forEach to log each number
numers.forEach(num => {
  console.log(num);
});

// 86
// Array of words
const arrwords = ["apple", "banana", "cherry"];

// Use forEach to log each word's length
arrwords.forEach(word => {
  console.log(`${word}: ${word.length}`);
});

// 87
// Array of numbers
const nums = [1, 2, 3, 4, 5];

// Use reduce to calculate the sum
const sum = nums.reduce((acc, num) => acc + num, 0);

// Log the result
console.log("Sum:", sum);

// 88
// Array of words
const wors = ["Hello", "world", "this", "is", "JavaScript"];

// Use reduce to concatenate words with spaces
const sentence = wors.reduce((acc, word) => acc + " " + word);

// Log the result
console.log(sentence);

// 89
// Array of numbers
const numrs = [1, 3, 5, 7, 8];

// Use some to check if there's at least one even number
const hasEven = numrs.some(num => num % 2 === 0);

// Log the result
console.log(hasEven);

// 90
// Array of fruits
const fruitList = ["apple", "banana", "cherry", "date"];

// Use some to check if any fruit name has more than 5 characters
const hasLongName = fruitList.some(item => item.length > 5);

// Log the result
console.log(hasLongName);

// 91
// Array of numbers
const numbersList = [2, 4, 6, 8, 10];

// Use every to check if all numbers are even
const allEven = numbersList.every(num => num % 2 === 0);

// Log the result
console.log(allEven);

// 93
// Array of numbers
const numArray = [1, 3, 5, 7, 8];

// Use find to get the first even number
const firstEven = numArray.find(value => value % 2 === 0);

// Log the result
console.log(firstEven);

// 94
// Array of numbers
const numbArray = [1, 3, 5, 7, 8];

// Use findIndex to get the index of the first even number
const firstEvenIndex = numbArray.findIndex(value => value % 2 === 0);

// Log the result
console.log(firstEvenIndex);

// 97
// Function that returns a promise resolving after given milliseconds
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Use delay to log after 2 seconds
delay(2000).then(() => {
  console.log("Hello, world!");
});

// 98
// Function that returns a promise with some data
function fetchData() {
  return new Promise((resolve) => {
    const data = { id: 1, name: "Urooj", role: "Developer" };
    resolve(data);
  });
}

// Chain .then() to log the data
fetchData().then((result) => {
  console.log(result);
});

// 99
// Function that returns a promise with user data
function fetchUserData() {
  return new Promise((resolve, reject) => {
    const user = { name: "Urooj", age: 25 }; // try removing age to test rejection

    if (user.age !== undefined) {
      resolve(user);
    } else {
      reject("Error: User data is missing the age property.");
    }
  });
}

// Using .then() and .catch() to handle success and error
fetchUserData()
  .then((data) => {
    console.log("User data:", data);
  })
  .catch((error) => {
    console.log(error);
  });

// 100
function getWeather() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate success or error randomly
      const success = Math.random() > 0.5; 

      if (success) {
        resolve({ temperature: 28, condition: "Sunny" });
      } else {
        reject("Failed to fetch weather data ");
      }
    }, 1000); // 1 second delay
  });
}

// Using the function
getWeather()
  .then(data => {
    console.log(`Weather fetched: ${data.temperature}°C, ${data.condition}`);
  })
  .catch(error => {
    console.log(`Error: ${error}`);
  });

// 101
// Delay function from Task 1
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Async function that waits 2 seconds before logging
async function sayHello() {
  await delay(2000); // wait for 2 seconds
  console.log("Hiiii!");
}

// Call the async function
sayHello();

// 102
// Example fetchUserData function from Task 2
function fetchUserData() {
  return new Promise((resolve, reject) => {
    const user = { name: "Urooj", age: 25 }; // try removing age to test rejection

    if (user.age !== undefined) {
      resolve(user);
    } else {
      reject("Error: User data is missing the age property.");
    }
  });
}

// Async function using await and try/catch
async function getUserData() {
  try {
    const userData = await fetchUserData();
    console.log("User data:", userData);
  } catch (error) {
    console.log("Error:", error);
  }
}

// Call the async function
getUserData();

// 103
// Function to fetch user data (returns a promise)
function fetchUser() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: 1, name: "Urooj", age: 25 });
    }, 1000); // simulate 1 second delay
  });
}

// Function to fetch posts for a given user (returns a promise)
function fetchPosts(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 101, title: "Post 1" },
        { id: 102, title: "Post 2" },
      ]);
    }, 1000); // simulate 1 second delay
  });
}

// Async function to fetch user and then their posts
async function getUserAndPosts() {
  try {
    const user = await fetchUser();
    console.log("User data:", user);

    const posts = await fetchPosts(user.id);
    console.log("User posts:", posts);
  } catch (error) {
    console.log("Error:", error);
  }
}

// Call the async function
getUserAndPosts();

// 104
// Modified fetchUser function
function fetchUser() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = null; // change to an object to simulate found user

      if (user) {
        resolve(user);
      } else {
        reject("Error: User not found ");
      }
    }, 1000); // simulate 1 second delay
  });
}

// Async function to fetch user and handle errors
async function getUserInfo() {
  try {
    const userData = await fetchUser();
    console.log("User data:", userData);
  } catch (error) {
    console.log(error);
  }
}

// Call the async function
getUserInfo();

// 105
// Function that simulates an API call
function apiCall(name) {
  return new Promise((resolve, reject) => {
    const delay = Math.floor(Math.random() * 2000) + 500; // 500ms - 2500ms
    setTimeout(() => {
      const success = Math.random() > 0.2; // 80% chance of success
      if (success) {
        resolve(`Data from ${name} (delay: ${delay}ms)`);
      } else {
        reject(`Error fetching ${name}`);
      }
    }, delay);
  });
}

// Async function to call API three times in sequence
async function getData() {
  try {
    const result1 = await apiCall("Call 1");
    console.log(result1);

    const result2 = await apiCall("Call 2");
    console.log(result2);

    const result3 = await apiCall("Call 3");
    console.log(result3);
  } catch (error) {
    console.log("Error:", error);
  }
}

// Call the async function
getData();
