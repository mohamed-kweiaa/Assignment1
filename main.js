// Assignment 1

//************************************************************************************/
// A. Part 1: Coding Questions

// 1.

console.log(Number("123") + 7);

//*-------------------------------------------------------------------------- */

// 2.

const input1 = 0;

if (!input1) {
  console.log("Invalid");
}

//*-------------------------------------------------------------------------- */

// 3.

for (let i = 0; i < 11; i++) {
  if (i % 2) {
    console.log(i);
  } else {
    continue;
  }
}

//*-------------------------------------------------------------------------- */

// 4.

const ARR_OF_NUMBERS1 = [1, 2, 3, 4, 5];

console.log(ARR_OF_NUMBERS1.filter((num) => num % 2 === 0));

//*-------------------------------------------------------------------------- */

// 5.

const ARR_OF_NUMBERS2 = [1, 2, 3];
const ARR_OF_NUMBERS3 = [4, 5, 6];

const MERGED_ARR = [...ARR_OF_NUMBERS2, ...ARR_OF_NUMBERS3];
console.log(MERGED_ARR);

//*-------------------------------------------------------------------------- */

// 6.
function weekDays(USERINPUT1) {
  switch (USERINPUT1) {
    case 1:
      console.log("Sunday");
      break;
    case 2:
      console.log("Monday");
      break;
    case 3:
      console.log("Tuesday");
      break;
    case 4:
      console.log("Wednesday");
      break;
    case 5:
      console.log("Thursday");
      break;
    case 6:
      console.log("Friday");
      break;
    case 7:
      console.log("Saturday");
      break;
    default:
      console.log("Make Sure The Number You Enter Is In The Range.");
      break;
  }
}

weekDays(2);

//*-------------------------------------------------------------------------- */

// 7.

const ARR_OF_STRINGS1 = ["a", "ab", "abc"];

const LENGTHS = ARR_OF_STRINGS1.map((str) => str.length);
console.log(LENGTHS);

//*-------------------------------------------------------------------------- */

// 8.

function numberDivisible(USERINPUT2) {
  if (USERINPUT2 % 3 === 0 && USERINPUT2 % 5 === 0) {
    console.log('Divisible by both');
  } else {
    console.log("This Number Is Not Dividable by 3 and 5 at the same time");
  }
}

numberDivisible(15)

//*-------------------------------------------------------------------------- */

// 9.

function numberSquare(USERINPUT3) {
  const SQUARE = (a) => a ** 2;
  console.log(SQUARE(USERINPUT3));
}

numberSquare(5)

//*-------------------------------------------------------------------------- */

// 10.

const person = {name: 'john' , age: 25};

function formatPerson({ name, age }) {
    return `${name} is ${age} years old`;
}
console.log(formatPerson(person));

//*-------------------------------------------------------------------------- */

// 11.

const SUM = (...numbers) => {
  return numbers.reduce((total, n) => total + n);
};

console.log(SUM(1, 2, 3, 4, 5));

//*-------------------------------------------------------------------------- */

// 12.

function delayedSuccess() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Success");
        }, 3000);
    });
}

async function run() {
    const message = await delayedSuccess();
    console.log(message);
}
run();

//*-------------------------------------------------------------------------- */

// 13.

const ARROFNUMBERS3 = [1, 3, 7, 2, 4];

const maxNumber = (arr1) => Math.max(...arr1)

console.log(maxNumber(ARROFNUMBERS3));

//*-------------------------------------------------------------------------- */

// 14.

function objKeys(object) {
  const KEYS = [];
  for (let key in object) {
    if (object.hasOwnProperty(key)) {
      KEYS.push(key);
    }
  }
  return KEYS;
}

const DATA = { name: "John", age: 30 };
console.log(objKeys(DATA));

//*-------------------------------------------------------------------------- */

// 15.

let data2 = "The quick brown fox";

const WORDS2 = (str1) => str1.split(" ");
console.log(WORDS2(data2));

//*-------------------------------------------------------------------------- */

// running functions in async await way (for prompt alternative from terminal RL method)

// (async () => {
//   await NumberDividable();
//   await NumberSquare();
// })();

//*-------------------------------------------------------------------------- */







//************************************************************************************/

// A. Part 2: Essay Questions


//*-------------------------------------------------------------------------- */

// 1. What is the difference between forEach and for...of? When would you use each?

    //* forEach() :
    // the forEach() method is an iterative generic method,
    // forEach() does not wait for promises.
    // forEach() A method available only on arrays (and array-like objects).
    // forEach() Takes a callback function that receives (element, index, array).
    // forEach() Cannot use break, continue, or return to exit the loop early — it always iterates over every element..
    // 

    //* for..of :
    // for..of > A statement executes a loop that operates on a sequence of values sourced from an iterable object.
    // for..of > Supports break, continue, and return — you can exit early.
    // for..of > Works naturally with async/await inside async functions.


    //* when to use each : 
    
    // if it's simple array iteration we use forEach() , if we need to break/continue out of the loop we use for..of .
    // if we have to await async we use for..of , if we don't wait at all we use forEch().



//*-------------------------------------------------------------------------- */

// 2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples.

    //* Hoisting :
      // Hoisting is JavaScript's behavior of moving variable and function declarations to the top of their scope before the code executes.
      // var >> hoisted and initialized with undefined.
      // let / const >> hoisted but NOT initialized (TDZ).
      // function declarations >> fully hoisted (both name and body).
      //  Examples:
        //  console.log(x); // undefined
        //  var x = 5;
        //  console.log(x); // 5
      //
      //  greet(); // "Hello" — works before the declaration
      //  function greet() { console.log("Hello"); }
      //
      //  console.log(y); // ReferenceError: Cannot access 'y' before initialization
      //  let y = 10;

    //* Temporal Dead Zone (TDZ) :
      // the TDZ is the period between the start of the scope and the line where the variable is declared.
      // during this zone, the variable exists (it's hoisted) but you cannot access it — any attempt throws a ReferenceError.
      // TDZ applies to let and const only.
      //  Example:
        //  {
        //    // --- TDZ for 'name' starts here ---
        //    console.log(name); // ReferenceError
        //    // --- TDZ for 'name' ends here ---
        //    let name = "John";
        //    console.log(name); // "John" — works fine after declaration
        //  }


//*-------------------------------------------------------------------------- */

// 3. What are the main differences between == and ===?

    //* == >> Loose Equality : Applies Type Coercion first then Compares The Value.
    //  === >> Strict Equality : No Conversions then Compares The Value + The Type.
    //  Examples:
    //  if (2 == '2') // True.
    //  if (2 === '2') // False.
    //  */

//*-------------------------------------------------------------------------- */

// 4. Explain how try-catch works and why it is important in async operations.

    //* try-catch :
      // try-catch is a mechanism for error handling in JavaScript.
      // it lets you attempt to run code and catch any errors that occur, preventing your program from crashing.
      // JavaScript executes the code inside try.
      // if no error occurs >> catch is skipped.
      // if an error is thrown >> execution jumps immediately to catch, and the error object is available as a parameter.
      // finally (optional) >> runs ALWAYS, whether error occurred or not.
      //  Example:
        //  try {
        //    const result = JSON.parse("invalid json");
        //  } catch (error) {
        //    console.log(error.message);
        //  } finally {
        //    console.log("Done");
        //  }

    //* why it is important in async operations :
      // async operations (API calls, file reading, database queries) are unpredictable — they can fail due to network issues, invalid data, server errors, etc.
      // without try-catch, an unhandled error will crash your application.
      // with async/await, try-catch becomes essential to handle rejected promises.
      //  Example:
        //  async function fetchData() {
        //    try {
        //      const response = await fetch("https://api.example.com/data");
        //      const data = await response.json();
        //      console.log(data);
        //    } catch (error) {
        //      console.log("Request failed:", error.message);
        //    }
        //  }



//*-------------------------------------------------------------------------- */

// 5. What’s the difference between type conversion and coercion? Provide examples of each.

    //* Type Conversion >> Explicitly converting a value from one type to another.
    //  Example: let num = Number("42"); // Converts string "42" to number 42
    //  Example: let str = String(100); // Converts number 100 to string "100"

    //* Type Coercion >> Implicitly converting a value from one type to another by the engine.
    //  Example: let result = "5" + 3; // "53" - number is coerced to string
    //  Example: let result = "5" - 3; // 2 - string is coerced to number


//*-------------------------------------------------------------------------- */


//************************************************************************************/