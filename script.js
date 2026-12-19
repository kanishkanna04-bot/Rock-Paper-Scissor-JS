{
    
    function getComputerChoice(){
    a=Math.random();
    if(a<0.3){return "Rock";}
    else if(a<0.6){return "Paper";}
    else{return "Scissor";}
    }

    function getHumanChoice(){
       console.log("1.Rock||2.Paper||3.Scissor");
       a=Number(prompt("Enter ur choice"));
       if(a===1){
        return "Rock";
       }

       if(a===2){
        return "Paper";
       }

       if(a==3){
        return "Scissor";
       }
       return null;
       
    }

    let humanScore=0;
    let computerScore=0;

    function playRound(humanChoice,computerChoice){
        if(humanChoice=="Rock"){
            if(computerChoice=="Paper"){
                console.log("you lose ||paper beats rock");
                computerScore++;
            }

            if(computerChoice=="Scissor"){
                console.log("you win||rock beats scissor");
                humanScore++;
            }
        }

       if(humanChoice=="Paper"){
            if(computerChoice=="Rock"){
                console.log("you win ||paper beats rock");
                humanScore++;
            }

            if(computerChoice=="Scissor"){
                console.log("you lose||scissor beats paper");
                 computerScore++;
            }
        }
        
        if(humanChoice=="Scissor"){
            if(computerChoice=="Rock"){
                console.log("you lose ||rock beats scissor");
                 computerScore++;
            }

            if(computerChoice=="Paper"){
                console.log("you win||Scissor beats paper");
                humanScore++;
            }
        }
        
    }

    for(let i=0;i<5;i++){
        hC=getHumanChoice();
        cC=getComputerChoice();

        playRound(hC,cC);
    }


    if(humanScore>computerScore){
        console.log("U win!!!");

    }

    else{
        console.log("You Lose!!!!!");
    }

    

}