console.log("testing");
/**
 * Variables
 **/
let name1 = `isaac`;
let isStudent = true;
let isInstructor = false;
name1 = "nifemi";
const track = "Software Development";

/**
 * function
 **/
function whoAreYou(userName, color, age, state, mobile) {
  return console.log(`
   My name is ${userName},
   my favourite color is ${color},
   i am ${age} year old,
   i am from ${state} state,
   you can contact me on ${mobile} `);
}

whoAreYou("eddidy", "blue", 30, "akwa ibom", "+2347689336534326");

/**
 * conditional statement(if/else)
 **/
const num = 100;
if (num > 180) {
  console.log(`${num} is greater`);
} else {
  console.log(`${num} is lesser`);
}

if (num > 100) {
  console.log(`${num} is greater`);
} else if (num === 100) {
  console.log(`${num} is equal`);
} else if (num === 0) {
  console.log(`${num} is zero`);
} else {
  console.log(`${num} is lesser`);
}

let newSum = 20;
console.log("current sum is: ", newSum);
newSum++;
console.log("current sum incretion is: ", newSum);
newSum--;
console.log("current sum decrement is: ", newSum);
newSum = 40;
console.log("current sum reassignment is: ", newSum);

/**
 * Objects
 **/

/**
 * DOM
 **/

// get element by id
const btn = document.getElementById("btn");
console.log(btn);

// get element by className
const p = document.getElementsByClassName("paragraph");
console.log(p);

// get element by tagName
const spn = document.getElementsByTagName("span");
console.log(spn);

// query selector
const sftwr = document.querySelector(".software");
console.log(sftwr);

// query selector All
const sftwr2 = document.querySelectorAll(".software");
console.log(sftwr2);

// EventsListeners
btn.addEventListener("click", () => {
  console.log("you are a minor");
});
