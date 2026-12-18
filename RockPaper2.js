    const rock=document.querySelector("#rock");
    const paper=document.querySelector("#paper");
    const scissors = document.querySelector("#scissore");
    const display=document.querySelector("#dispaly");
    const submit=document.querySelector("#submit")
    const disp=document.createElement("p");
    const disp1=document.createElement("p");
    const disp2=document.createElement("p");
    const round=document.createElement("p");
    display.classList.add("display");

let countme=0;
let round1=0;
let countcom=0;

function humanchoice(x)
{

    if(x===1)
    {
        return "rock";
    }
   else if(x===2)
    {
        return "paper";
    } 
   else
    {
        return "scissores";
    } 
}

function computerChoice()
 {
   let c=Math.floor(Math.random()*3+1)

     if(c===1)
    {
        return "rock";
    }
   else if(c===2)
    {
        return "paper";
    } 
   else
    {
        return "scissores";
    } 
 }

   const humanSelection=humanchoice();
 const computerSelection=computerChoice();
 
 function playRound(humanSelection,computerSelection)
 {

    if(humanSelection==="rock" && computerSelection==="paper" )
     {
         countcom++;
         round1++;
        disp.textContent+=`\nROUND ${round1}\n paper beats rock computer won.`;
            
        return display.appendChild(disp)   
     }
    else if(humanSelection==="paper" && computerSelection==="rock")
        {
            countme++;
            round1++;
             disp.textContent+=`\nROUND ${round1}\n paper beats rock you won`;
        return display.appendChild(disp);
        } 
    else if(humanSelection==="paper" && computerSelection==="scissores" )
     {
         countcom++;
         round1++;
         disp.textContent+=`\nROUND ${round1}\n scissores beats paper computer won`;
        return display.appendChild(disp);
     }
     else if(humanSelection==="scissores" && computerSelection==="paper" )
     {
            countme++;
            round1++;
            disp.textContent+=`\nROUND ${round1}\n scissores beats paper you won`;
        return display.appendChild(disp);
     } 
    else if(humanSelection==="scissores" && computerSelection==="rock" )
     {
        countcom++;
        round1++;
        disp.textContent+=`\nROUND ${round1}\n rockbeats scissores computer won`;
        return display.appendChild(disp);
       
     } 
     else if(humanSelection==="rock" && computerSelection==="scissores" )
     {
        countme++;
        round1++;
        disp.textContent+=`\nROUND ${round1}\n rockbeats scissores you won`;
        return display.appendChild(disp);
     }  
     else if(humanSelection===computerSelection)
        {
            countcom;
            countme;
            round1++;
            disp.textContent+=`\nROUND ${round1}\n Draw`;
            return display.appendChild(disp);
        }

 }
     
      function roundcoun()
        {

        }
 
   
 rock.addEventListener("click", () =>{
     const humanSelection = humanchoice(1);
     const computerSelection=computerChoice();
    display.append(playRound(humanSelection,computerSelection));  
    
 });

 paper.addEventListener("click", ()=>{
    const humanSelection=humanchoice(2);
    const computerSelection=computerChoice();
    display.append(playRound(humanSelection,computerSelection));
   
    
 });

 scissors.addEventListener("click", ()=>{
    const humanSelection=humanchoice(3);
    const computerSelection=computerChoice();
     display.append(playRound(humanSelection,computerSelection));
    
 });

 submit.addEventListener("click", () =>{
     if(countme > countcom)
      {
        display.append(`You won! ${countme} to ${countcom} within ${round1} round` );
      }
      else if(countme===countcom)
      {
        display.append(`Draw ${countme} to ${countcom}  within ${round1} round`);
      }
     else
      {
        display.append(`You lose! ${countme} to ${countcom}  within ${round1} round`);
      }
       countme=0;
       countcom=0;
       round1=0;
 });

  
 

