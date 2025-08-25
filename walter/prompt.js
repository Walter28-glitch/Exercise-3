const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function getGuess() {
  return new Promise((resolve) => {
    rl.question("Enter a letter: ", (input) => {
      resolve(input.toUpperCase());
    });
  });
}

function showMessage(message) {
  console.log(message);
}

module.exports = {
  getGuess,
  showMessage,
  rl 
};