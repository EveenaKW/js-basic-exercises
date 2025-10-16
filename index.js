// 1. Print numbers from 1 to 10
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// 2. Sum of array
function sumArray(numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}

// 3. Find largest number
function findLargest(numbers) {
    return Math.max(...numbers);
}

// 4. Check even or odd
function isEvenOrOdd(num) {
    return num % 2 === 0 ? "Even" : "Odd";
}

// 5. Reverse a string
function reverseString(str) {
    return str.split('').reverse().join('');
}

// 6. Merge arrays using spread operator
const a = [1, 2];
const b = [3, 4];
const result = [...a, ...b];
console.log(result); // [1, 2, 3, 4]

// 7. Filter even numbers
const numbers = [1, 2, 3, 4, 5, 6];
const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers); // [2, 4, 6]

// 8. Template literals
const name = "Alice";
const msg = `Hello ${name}, welcome!`;
console.log(msg);

// 9. Arrow function
const greet = name => `Hello, ${name}`;
console.log(greet("Bob"));
