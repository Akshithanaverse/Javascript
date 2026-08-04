// console.log(1);
// console.log(2);

// let age = 21;
// let year = 2026;
// console.log(age, year);
// console.log(year);

// age = 18;
// console.log(age);

// const pi = 3.14;
// console.log(pi);

// // pi = 5;

// var score = 75;
// console.log(score);

//strings
// console.log('Hello, World');
// let email = 'ak@ninja.com';
// console.log(email);

//String Concatenation
// let firstName = 'Brandon';
// let lastName = 'Sanderson';
// let fullName = firstName+' '+lastName;
// console.log(fullName);

//getting characters
// console.log(fullName[0]);

//String length
// console.log(fullName.length);

//String Methods
// console.log(fullName.toUpperCase());
// let result = fullName.toLowerCase();
// console.log(result, fullName);

// let index = email.indexOf('@');
// console.log(index);

// //Common string methods
// result = email.lastIndexOf('a');

// result = email.slice(0,8);
// result = email.substr(0,2);
// result = email.replace('n','m');
// result = email.replace('n','w');

// console.log(result);

//Numbers
// let radius = 10;
// const pi = 3.14;

// console.log(radius, pi);

// //Math Operators +, -, *, /, **, %
// console.log(10/2);
// let result = radius%3;
// result = pi * radius ** 2;

// //Order of operation - B I D M A S
// result = 5 * (10-3)**2;

// console.log(result);

// let likes = 10;
// // likes = likes+1;
// // likes++;
// likes+=10;
// likes -= 5;
// likes*=10;
// likes/=2;
// console.log(likes);
// likes--;
// console.log(likes);

//NaN - Not a number
// console.log(5/'Hello');
// console.log(5*'Banana');

// // result = 'The Blog Has '+likes+ ' '+'likes';
// console.log(result);

// //Template Strings
// const title = 'Best reads of 2019';
// const author = 'Mario';
// const likes = 30;

// //Concatenation way
// result = 'The blog called '+title+ ' by '+author+' has '+likes+ ' likes ';
// console.log(result);


// //Template String way
// result = `The blog called ${title} by ${author} has ${likes} likes`;
// console.log(result);
// //Creating html templates
// let html = `
// <h2>${title}</h2>
// <p>${author}</p>
// <span>This blog has ${likes} likes</span>
// `
// console.log(html);

// let ninjas = ['Shaun', 'Ryan', 'Chun-li'];
// ninjas[1] = 'Ken';
// console.log(ninjas[1]);

// let ages = [20, 30, 35, 40];
// console.log(ages[2]);

// let random = ['Shaun', 'Crystal', 30, 20];
// console.log(random);

// console.log(ninjas.length);

// //array methods
// result = ninjas.join(',');
// result = ninjas.indexOf('Chun-li');    
// result = ninjas.concat(['Ken','Crystal']);
// console.log(ninjas);
// result = ninjas.push('Ken'); //destructive method
// result = ninjas.pop();//dm

// console.log(result);

// let age = null;
// console.log(age, age+3, `the age is ${age}`);

//booleans & comaprisons
// console.log(true, false, "true", "false");


//methods can return booleans
// let email = 'ak@ninja.com';
// let names = ['mario','luigi','toad'];
// let result = email.includes('!');
// result = names.includes('luigi');
// console.log(result);

//comaprison operators
// let age = 25;
// console.log(age == 25);
// console.log(age == 30);
// console.log(age > 20);

// let name = 'Shaun';
// console.log(name == 'Shaun');
// console.log(name == 'shaun');
// console.log(name > 'rystal'); //lower case letters greater than upper case letters

//loose comparison (different types can still be equal)
// console.log(age == 25);
// console.log(age == '25');
// console.log(age != 25);
// console.log(age != '25');

//strict comparison (different types cannot be equal)
// console.log(age === 25);
// console.log(age === '25');
// console.log(age !== 25);
// console.log(age !== '25');

//Type conversion
// let score = '1000';

//  score = Number(score);
// console.log(score+1);

// console.log(typeof score);

// let result = Number('hello')
// let result = String(50);
// let result =  Boolean(100);
// let result = Boolean('');
// console.log(result, typeof result);

//for loops
// for(let i=0; i<5; i++){
// console.log('in loop: ',i);
// }
// const names = ['Shaun','Mario','Luigi'];
// for(let i=0; i<names.length; i++){
//     // console.log(names[i]);
//     let html = `<div>${names[i]}</div>`;
//     console.log(html);
// }
//while loop
// let i=0;
// while(i<names.length){
//         let html = `<div>${names[i]}</div>`;
//     console.log(html);
//     i++;
// }

//do while loop
// let i=0;
// do {
//     console.log(i);
//     i++;
// }while(i<5);

//if statements
// const age = 20;
// if(age >=20){
//     console.log("You are 20 or greater");
// }

//logical operators
// const password = 'password';
// if(password.legnth >=12 && password.includes('@')) {
//     console.log('Password is very strong');
// } else if(password.length>=8 || (password.includes('@') && password.length>=5)){
//     console.log('Password is strong enough');
// } else {
//     console.log('Password is not strong');
// }

// //logical NOT
// let user  = true;
// if(!user){
//     console.log('True');
// } else {
//     console.log('False');   
// }
// console.log(!true);
// console.log(!false);

//break and continue
// const scores = [50, 35, 0, 30, 100, 20 ,10];
// for(let i=0; i<scores.length; i++){
//     if(scores[i]===0) continue;
//     console.log('Your score,', scores[i]);
//     if(scores[i]===100){
//         console.log('Congrats!, You got the top score');
//         break;
//     }
// }

//Switch statements
// const grade = 'F';
// switch (grade) {
//     case 'A':
//         console.log('Score A');
//         break;
//     case 'B':
//         console.log('Score B');
//         break;
//     case 'C':
//         console.log('Score C');
//         break;
//     case 'D':
//         console.log('Score D');
//         break;
//     case 'E':
//         console.log('Score E');
//         break;
//     default:
//         console.log('Invalid Score');
//         break;
// }


//variables & block scope
// const age = 30;

// if(true) {
//     const age = 40;
//     const name = 'Shaun';
//     console.log('Inside code block,', age, name);
//     if(true){
//         const age = 60;
//         console.log('Inside nested code block: ', age);
//         var test = 'Hello';
//     }
// }
// console.log('Outside code block: ', age, name, test);

//Functions
//function declaration
// function greet() {
//     console.log('Hello there!');
// }

//function expression
// const speak = function(){
//     console.log('Good day!');
// };


// greet();
// speak();
// // const speak = function(){
// //     console.log('Good day!');
// // };

// function greet() {
//     console.log('Hello there!');
// }

//arguments and parameters
// const speak = function(name = 'Luigi', time = 'Night'){ //default values
//     console.log(`Good ${time}!, ${name}`);
// };

// speak('Akshitha','Night');

//Regular Function
// const calcArea = function(radius){
//     return 3.14 * radius ** 2;
// };

//Arrow Function
// const calcArea = radius => 3.14 * radius ** 2;


// let area = calcArea(5);
// console.log(area);

// const greet = () => 'Hello, World!';
// console.log(greet());

// const bill = (products, tax) => {
//     let total = 0;
//     for(let i=0; i<products.length; i++) {
//         total+= products[i] + products[i] * tax;
//     }
//     return total;
// }

// // console.log(bill([10,25,30], 0.2));

// const name = 'Shaun';

// //functions
// const greet = () => 'Hello';
// let resultOne = greet();
// console.log(resultOne);

// //methods
// let resultTwo= name.toUpperCase();
// console.log(resultTwo);  


//call backs and for each
// const myFunc = function(callBackFunc) {
//     let value = 50;
//     callBackFunc(value);
// };

// myFunc( value => {
//     console.log(value);
// })

// let people = ['Mario','luigi','ryu','shaun','chun-li'];

// const logPerson = (person, index) => {
//     console.log(`${index} - Hello ${person}`);
// }

// people.forEach(logPerson);

//Get a reference to the 'ul'

// const ul = document.querySelector('.people');

// const people = ['mario','luigi','ryu','shaun','chun-li'];

// let html = ``;
// people.forEach(person => {
//      html += `<li style="color: purple">${person}</li>`;
// })

// console.log(html);
// ul.innerHTML = html;

//Object Literals
// 

//Math Objects
// console.log(Math);
// console.log(Math.PI);
// console.log(Math.E);

// const area = 7.2;
// console.log(Math.trunc(area));

// //random number generation
// const random = Math.random();
// console.log(random);
// console.log(Math.round(random * 100)); // random numbers between 1 and 100

//Primitive values
// let scoreOne  = 50;
// let scoreTwo = scoreOne;

// console.log(`Score One: ${scoreOne}, Score Two ${scoreTwo}`);
// scoreOne = 100;
// console.log(`Score One: ${scoreOne}, Score Two ${scoreTwo}`);

//reference values

const userOne = {name:'ryu', age:30};
const userTwo = userOne;
console.log(userOne, userTwo);
userOne.age = 50;
console.log(userOne, userTwo);
