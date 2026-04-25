let userScore = 0;
let computerScore = 0;

const rock = document.getElementById("rockBtn");
const paper = document.getElementById("paperBtn");
const scissor = document.getElementById("scissorBtn");
const userImg = document.getElementById("uImg");
const computerImg = document.getElementById("cImg");
const outcome = document.getElementById("resultTxt")
const uScore = document.getElementById("uScore");
const cScore = document.getElementById("cScore");


rock.addEventListener('click', () =>{
    const userChoice = "rock";
    const computerChoice = getComputerChoice();
    const result = playRound(userChoice, computerChoice);
    updateScore(result);
});
paper.addEventListener('click', () =>{
    const userChoice = "paper";
    const computerChoice = getComputerChoice();
    const result = playRound(userChoice, computerChoice);
    updateScore(result);
});
scissor.addEventListener('click', () =>{
    const userChoice = "scissors";
    const computerChoice = getComputerChoice();
    const result = playRound(userChoice, computerChoice);
    updateScore(result);
});

function playRound(user, computer){
    getImage(user, computer);
    if (user === computer) return "Draw";
    const rules = {
        rock: "scissors",
        paper: "rock",
        scissors: "paper",
    };
    return rules[user] === computer ? "Win" : "Lose";
}

function getImage(user, computer){
    const images = {
        rock: "./img/rock.png",
        paper: "./img/paper.png",
        scissors: "./img/scissors.png",
    }

    userImg.src = images[user];
    computerImg.src = images[computer]
}

function getComputerChoice(){
    const choices = ["rock", "paper", "scissors"];
    const randomChoice = choices[Math.floor(Math.random() * choices.length)];
    return randomChoice;
}

function updateScore(result){
    outcome.textContent = `${result}!`
    if(userScore >= 5 || computerScore >= 5){
        userScore = 0;
        computerScore = 0;
    }

    if(result === "Draw") return;
    if(result === 'Win'){
        userScore++;
    } else {
        computerScore++;
    } 

    uScore.textContent = `You: ${userScore}`;
    cScore.textContent = `Computer: ${computerScore}`;

    if (userScore === 5){
        outcome.textContent = `You Win!`;
    } else if (computerScore === 5){
        outcome.textContent = "You Lose!";
    }

    


}
