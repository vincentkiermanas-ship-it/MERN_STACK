const prompt = require('prompt-sync')();

const number1 = prompt('Enter a number: ');
const number2 = prompt('Enter a number: ');
const operator = prompt('Enter a Sign');

let result;
 
switch (operator) {
    case '+':
        result = number1 + number2;
        console.log(`The result of ${number1} + ${number2} is: ${result}`);
        break;
   case '*':
        result = number1 * number2;
        console.log(`The result of ${number1} * ${number2} is: ${result}`);
        break;
    case '-':
        result = number1 - number2;
        console.log(`The result of ${number1} - ${number2} is: ${result}`);
        break
}

