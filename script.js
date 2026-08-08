function getComputerChoice(){    
    //putting the computer choices in an array means that rock = 0, paper = 1, scissor = 2
      
    let computerchoice = ["rock", "paper", "scissor"]

    let choice = computerchoice[Math.floor(Math.random() * computerchoice.length)];
    console.log(choice);
    return choice;
}

// getComputerChoice();

function getHumanChoice(){
    const userChoice = window.prompt("Choose Rock, Paper or Scissor");
    return userChoice;
}

let humanScore = 0
let computerScore = 0

function playRound(userChoice, computerChoice) {
    userChoice = userChoice.toLowerCase();

    if (userChoice === computerChoice) {
        console.log("It's a TIE!");
    }
    else if (userChoice === "rock" && computerChoice === "paper") {
        console.log("Computer WINS!");
        computerScore++;
    }
    else if (userChoice === "rock" && computerChoice === "scissor") {
        console.log("User WINS!");
        humanScore++;
    }
    else if (userChoice === "paper" && computerChoice === "rock") {
        console.log("User WINS!");
        humanScore++;
    }
    else if (userChoice === "paper" && computerChoice === "scissor") {
        console.log("Computer WINS!");
        computerScore++;
    }
    else if (userChoice === "scissor" && computerChoice === "rock") {
        console.log("Computer WINS!");
        computerScore++;
    }
    else if (userChoice === "scissor" && computerChoice === "paper") {
        console.log("User WINS!");
        humanScore++;
    }
}

function playGame(){
    for(let i = 0; i < 5; i++){
        playRound(getHumanChoice(), getComputerChoice())
    }
    if(humanScore === computerScore){
        console.log(`It's a tie. The score is ${humanScore} - ${computerScore}`);
    }
    else if(humanScore > computerScore){
        console.log(`User WINS. The score is ${humanScore} - ${computerScore}`)
    }
    else {
    console.log(`Computer WINS. The score is ${humanScore} - ${computerScore}`);
}
}

playGame();


