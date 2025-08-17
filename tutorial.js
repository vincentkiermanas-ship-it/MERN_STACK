const prompt = require('prompt-sync')();
const name = prompt('Enter your name: ');
console.log(`Hello, ${name}! Welcome to the tutorial.`);

const play = prompt('Do you want to play a game? (yes/no): ');
if (play === 'yes') {
    
    console.log('Great! Let\'s start the game ' + name + '!');

const leftorright = prompt('Do you want to go left or right? (left/right): ');
    if (leftorright === 'left') {
        console.log('You chose to go left. You find a treasure chest!');
    } else if (leftorright === 'right') {
        console.log('You chose to go right. You encounter a dragon!');
    }

} else if (play === 'no') {
    console.log('No problem! Feel free to explore the tutorial.');
}
else {
    console.log('Invalid input. Please enter "yes" or "no".');
}