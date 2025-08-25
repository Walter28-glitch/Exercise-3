const data = require('./data');
const prompt = require('./prompt');

async function runGame() {
  const word = data.word;
  const maxAttempts = data.maxAttempts;

  let attemptsLeft = maxAttempts;
  let guessedLetters = [];
  let currentWord = Array(word.length).fill("_");

  function getHint(word) {
    return word[0];
  }

  while (attemptsLeft > 0 && currentWord.join("") !== word) {
    const guess = await prompt.getGuess();

    
    if (guess.length !== 1 || !/[A-Z]/.test(guess)) {
      prompt.showMessage("Please enter a valid single letter.");
      continue;
    }

    
    if (guessedLetters.includes(guess)) {
      prompt.showMessage("You already guessed that letter.");
      continue;
    }

    guessedLetters.push(guess);

    const correct = word.includes(guess);

    if (correct) {
      for (let i = 0; i < word.length; i++) {
        if (word[i] === guess) {
          currentWord[i] = guess;
        }
      }
      prompt.showMessage(`Correct! Current word: ${currentWord.join(" ")}`);
    } else {
      attemptsLeft--;
      prompt.showMessage(`Wrong! You have ${attemptsLeft} attempts left.`);

      if (attemptsLeft === 1) {
        prompt.showMessage(`This is your last attempt. Hint: ${getHint(word)}`);
      }
    }
  }

  if (currentWord.join("") === word) {
    prompt.showMessage(`🎉 Congratulations! You guessed the word: ${word}`);
  } else {
    prompt.showMessage(`❌ You ran out of attempts. The correct word was: ${word}`);
  }

  
  prompt.rl.close();
}

runGame();