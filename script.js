function getComputerChoice(){
    //rock = 1, paper = 2, scissor = 3
    let computerchoice = Math.floor(Math.random() * 3) + 1

    switch(computerchoice){
        case 1:
            computerchoice = "Rock";
            break;
        case 2:
            computerchoice = "Paper"
            break;
        case 3:
            computerchoice = "Scissor"
            break;
    }

    return computerchoice;    
    
}

console.log(getComputerChoice())



