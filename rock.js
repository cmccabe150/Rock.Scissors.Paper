let playerScore = 0;
let computerScore = 0;
let roundCount;

function encryption(turn){
    if(turn == "rock"){
        return 0;
    }
    if(turn == "paper"){
        return 1;
    }
    else{
        return 2;
    }
}
function decryption(turn){
    if(turn == 0){
        return "rock";
    }
    if(turn == 1){
        return "paper";
    }
    else{
        return "scissors";
    }
}

function getComputerChoice(){
        var choice = Math.random();
        console.log(choice);
        if(choice <=.33){
            return 0;
        }
        if(choice >= .66){
            return 1;
        }
        else{ 
            return 2;
        }
    }

function getPlayerChoice(){
    return window.prompt();
}

function winningPlayer(humanChoice, computerChoice){
    if(humanChoice - computerChoice == 0){
        console.log("Tie");
        return "Tie";
    }
    else if((humanChoice + 1) % 3 == computerChoice){
        console.log("Computer Wins");
        computerScore ++; 
        return "Computer Wins";
        
    }
    else{
        console.log("Player Wins");
        playerScore ++;
        return "Player Wins";
        
    }
    
}

function playRound(){
    for(var i = 0; i < 5; i++){
    let computerTurn = getComputerChoice();
    let playerTurn = encryption(getPlayerChoice().toLowerCase());
    console.log("Player Choice: " + decryption(playerTurn));
    console.log("Computer Choice: " + decryption(computerTurn));
    winningPlayer(playerTurn, computerTurn);
    console.log("Player Score:" + playerScore + " Computer Score:" + computerScore)
    }
}

playRound();