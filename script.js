{
    let noOfGame=document.querySelector("#no-of-g");
    let submitb=document.querySelector("#submitb");
    let rock=document.querySelector("#b1");
    let paper=document.querySelector("#b2");
    let scissor=document.querySelector("#b3");
    let output=document.querySelector("#output");
    let result=document.querySelector("#result");
    let humanChoice;
    let computerChoice;
    let n;
    let roundsPlayed=0;

    rock.addEventListener("click",()=>{
        humanChoice=rock.textContent.trim();
        handleClick(humanChoice);
    });

    paper.addEventListener("click",()=>{
        humanChoice=paper.textContent.trim();
        handleClick(humanChoice);
    });

     scissor.addEventListener("click",()=>{
        humanChoice=scissor.textContent.trim();
        handleClick(humanChoice);
    });

    function handleClick(choice){
        if(roundsPlayed<n){
            computerChoice=getComputerChoice();
            playRound(choice,computerChoice);
            roundsPlayed++;
        }

        if(roundsPlayed===n){
            if(humanScore>computerScore){
                result.textContent="You win";

            }
            else if(humanScore<computerScore){
                result.textContent="You lose";
            }
            else{
                result.textContent="Its a draw";
            }
        }
    }

    function getComputerChoice(){
    a=Math.random();
    if(a<0.3){return "Rock";}
    else if(a<0.6){return "Paper";}
    else{return "Scissor";}
    }

    let humanScore=0;
    let computerScore=0;

    function playRound(humanChoice,computerChoice){
        if(humanChoice===computerChoice){
            output.textContent+="Its a draw for this round \n";
        }
        if(humanChoice=="Rock"){
            if(computerChoice=="Paper"){
                output.textContent+=" you lose ||paper beats rock \n";
                computerScore++;
            }

            if(computerChoice=="Scissor"){
                output.textContent+="you win||rock beats scissor \n";
                humanScore++;
            }
        }

       if(humanChoice=="Paper"){
            if(computerChoice=="Rock"){
               output.textContent+="you win ||paper beats rock \n";
                humanScore++;
            }

            if(computerChoice=="Scissor"){
                output.textContent+="you lose||scissor beats paper \n";
                 computerScore++;
            }
        }
        
        if(humanChoice=="Scissor"){
            if(computerChoice=="Rock"){
                output.textContent+="you lose ||rock beats scissor \n";
                 computerScore++;
            }

            if(computerChoice=="Paper"){
                output.textContent+="you win||Scissor beats paper \n";
                humanScore++;
            }
        }
        
    }
    submitb.addEventListener("click",()=>{
        n=Number(noOfGame.value);
        humanScore=0;
        computerScore=0;
        roundsPlayed=0;
        result.textContent="";
        output.textContent="Game started, pick one... rock paper scissor \n";
    });
}