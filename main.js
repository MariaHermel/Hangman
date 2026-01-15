const instructionsButton = document.getElementById('instructionsButton');
const difficultyButton = document.getElementById('difficultyLevelButton');
const startButton = document.getElementById('startButton');
const restetButton = document.getElementById('resetButton');

const easyWords = [
    "cat", "dog", "tree", "book", "fish",
    "milk", "sun", "moon", "ball", "chair",
    "house", "apple", "water", "bread", "phone",
    "table", "grass", "mouse", "shirt", "clock"
];
const mediumWords = [
    "planet", "computer", "guitar", "picture", "library",
    "holiday", "kitchen", "window", "mountain", "teacher",
    "airport", "weather", "chocolate", "bicycle", "history",
    "language", "garden", "notebook", "battery", "pencil"
];
const hardWords = [
    "xylophone", "quarantine", "rhythm", "mnemonic", "astronomy",
    "philosophy", "psychology", "architecture", "bureaucracy", "chameleon",
    "consciousness", "miscellaneous", "entrepreneur", "refrigerator",
    "hippopotamus", "metamorphosis", "photosynthesis", "encyclopedia",
    "cryptography", "onomatopoeia"
];

function showMessage(text, buttons = []) {
    const box = document.getElementById('messageBox');
    const messageText = document.getElementById('messageText');
    const messageButtons = document.getElementById('messageButtons');
    
    messageText.innerHTML = text;
    messageButtons.innerHTML = '';

    buttons.forEach (button => {
        const btn = document.createElement('button');
        btn.innerText = button.text;
        btn.onclick = button.onClick;
        messageButtons.appendChild(btn);
    });

    box.classList.remove('hidden');
}

function closeMessage() {
    document.getElementById('messageBox').classList.add('hidden');
}

instructionsButton.addEventListener('click', showInstructions);

function showInstructions() {
    showMessage("Welcome to Hangman! Try to guess the word by selecting letters. You have a limit of 7 (seven)incorrect guesses before the game is over. Good luck!",
    [
        {
            text: "OK",
            onClick: closeMessage
        }
    ]
    );
}

difficultyButton.addEventListener('click', chooseDifficulty);

let wordlist = [];

function chooseDifficulty(){
    showMessage("Select Difficulty Level:", 
        [
        {
            text: "Easy",
            onClick: () => {
                wordlist = easyWords; 
                closeMessage();
                startGame();  
            }
        },
        {
            text: "Medium",
            onClick: () => {
                wordlist = mediumWords;
                closeMessage();
                startGame();
            }
        },
        {
            text: "Hard",
            onClick: () => {
                wordlist = hardWords;
                closeMessage();
                startGame();
            }
        }
    ]);
}

function generateLetterButtons(){
    const lettersContainer = document.getElementById('lettersContainer');
    lettersContainer.innerHTML = '';
    for(let i =65; i <= 90; ++i){
        const letter = String.fromCharCode(i);
        const button = document.createElement('button');
        button.innerText = letter;
        button.classList.add('letter-button');
        button.addEventListener('click', () => {
            guessLetter(letter);
            disableLetterButton(button);
        });
        lettersContainer.appendChild(button);
    }
}

function disableLetterButton(button){
    button.disabled = true;
    button.classList.add('disabled-button');
}

function updateWordDisplay(){
    const wordDisplay = document.getElementById('wordDisplay');
    wordDisplay.innerText = displayWord.join(' ');
}

function guessLetter(letter){
    if (remainingGuesses <= 0) {
        return; // No more guesses left
    }
    if(wordToGuess.includes(letter)){
        for(let i = 0; i < wordToGuess.length; ++i){
            if(wordToGuess[i] === letter){
                displayWord[i] = letter;
                ++remainingLetters;
            }
        }
        updateWordDisplay();
    } else {
        remainingGuesses--;
        const remainingGuesesDisplay = document.getElementById('remainingGuesesDisplay');
        remainingGuesesDisplay.innerText = `Remaining Guesses: ${remainingGuesses}`;
    }
    if(remainingGuesses === 0){
        showGameOverMessage();
    }
    if (remainingLetters === wordToGuess.length){
        showMessage("Congratulations! You've guessed the word! You are a winner!",
            [
                {
                    text: "Restart Game",   
                    onClick: () => {
                        closeMessage();
                        document.getElementById('gameWindow').classList.add('hidden');
                        document.getElementById('firstWindow').classList.remove('hidden');
                    }
                }
            ]);
    }
}

startButton.addEventListener('click', startGame);

let displayWord = [];
let remainingLetters = 0;
let remainingGuesses = 7;
let wordToGuess = "";

function startGame(){
    document.getElementById('firstWindow').classList.add('hidden');
    document.getElementById('gameWindow').classList.remove('hidden');
    if (wordlist.length === 0) {
        wordlist = easyWords; // Default to easy if no difficulty selected
    }
  
    wordToGuess = wordlist[Math.floor(Math.random() * wordlist.length)];
    wordToGuess = wordToGuess.toUpperCase();
    remainingGuesses = 7;
    remainingLetters = 0;

    displayWord = [];
    for( let i = 0; i < wordToGuess.length; ++i){
        if(wordToGuess[i] === ' '){
            displayWord.push(' ');
        } else {
            displayWord.push('_');
        }
    }
    if (remainingGuesses === 0){
        showMessage("No remaining guesses! The word was: " + wordToGuess,
            [
            {
                text: "Restart Game",   
                onClick: () => {
                    document.getElementById('gameWindow').classList.add('hidden');
                    document.getElementById('firstWindow').classList.remove('hidden');
                    closeMessage();
                    remainingGuesses = 7;
                    remainingLetters = 0;
                }
            }
        ]);
    }

    generateLetterButtons();
    updateWordDisplay();
    
    document.getElementById('remainingGuesesDisplay').innerText =
        `Remaining Guesses: ${remainingGuesses}`;
}

function showGameOverMessage(){
    showMessage("Game Over! The word was: " + wordToGuess,
        [
            {
                text: "Restart Game",   
                onClick: () => {
                    closeMessage();
                    document.getElementById('gameWindow').classList.add('hidden');
                    document.getElementById('firstWindow').classList.remove('hidden');
                    remainingGuesses = 7;
                    remainingLetters = 0;
                }
            }
        ]);
}
