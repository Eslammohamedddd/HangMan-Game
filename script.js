// letters

const letters = 'abcdefghijklmnopqrstuvwxyz';

// Get array from letters 
let lettersArray = Array.from(letters);

let lettersContainer = document.querySelector(".letters");

// Generate Letters

lettersArray.forEach(letter => {

    let span = document.createElement("span");

    let theletter = document.createTextNode(letter);

    span.appendChild(theletter);

    // add class to span 
    span.className = "letter-box";

    lettersContainer.appendChild(span);

});


// Object Of words

const words = {

  programming: ["python","javascript","sql","php","java","swift","dart","go"],

  sport: ["football","basket","badminton","volleyball","hockey","horsing ride"],

  countries: ["egypt","syria","palestine","yemen","bahrain","qatar"],

  people: ["mohamed salah","ronaldo","messi","maradona","iniesta"]

};


// Random property

let all = Object.keys(words);

let randomPro = Math.floor(Math.random() * all.length);

let randomName = all[randomPro];

let randomValue = words[randomName];

// random list to each element from any key in all object
let randomValueNumber = Math.floor(Math.random() * randomValue.length);

let randomProValueValue = randomValue[randomValueNumber];


// Set category

document.querySelector(".game-info .category span").innerHTML = randomName;


// select letter guess container

let letterGuessContainer = document.querySelector(".letters-game");

let guessletterArray = Array.from(randomProValueValue);


// create span depend word

guessletterArray.forEach(letter => {

    let emptyspan = document.createElement("span");

    if (letter === " ") {

        emptyspan.className = "with-space";

    }

    letterGuessContainer.appendChild(emptyspan);

});

// set status 



// select all spans inside letters-game
let GuessSpan = document.querySelectorAll(".letters-game span");


// set wrong 
let wrongAttempts = 0;

let theDraw = document.querySelector(".hangman-draw");
let gameOver =false;
// handle click
document.addEventListener("click", (e) => {

   
    if (gameOver) return;

    if (e.target.classList.contains("letter-box")) {

        e.target.classList.add("clicked");

        let theClickedLetter = e.target.innerHTML.toLowerCase();

        let thechosenWord = Array.from(randomProValueValue.toLowerCase());

        setStatus = false;

        thechosenWord.forEach((wordLetter, wordindex) => {

            if (theClickedLetter === wordLetter) {

                setStatus = true;

                GuessSpan.forEach((span, spanIndex) => {
                    if (wordindex === spanIndex) {
                        span.innerHTML = theClickedLetter;
                    }
                });

            }

        });


        if (setStatus !== true) {

            wrongAttempts++;

            theDraw.classList.add(`wrong-${wrongAttempts}`);

            document.getElementById("fail").play();

            if (wrongAttempts === 8) {

                endGame();

                gameOver = true;

                let lettersButtons =
                    document.querySelectorAll(".letters .letter-box");

                lettersButtons.forEach(btn => {
                    btn.classList.add("disabled");
                });

                letterGuessContainer.classList.add("finish");

            }

        } else {

            document.getElementById("success").play();

        }

    }

});
function endGame(){

// create popup
let div = document.createElement("div");

let text = document.createTextNode(
    `Game Over , the word is ${randomProValueValue}`
);

div.appendChild(text);

div.className = "popup";

document.body.appendChild(div);


// create button

let btn = document.createElement("button");

let textbtn = document.createTextNode("Skip");

btn.appendChild(textbtn);

btn.className = "skip";

btn.id = "skip";

document.body.appendChild(btn);


// action remove popup

let el = document.getElementById("skip");

el.onclick = function(){

    div.remove();

    btn.remove();
    location.reload();

};


}