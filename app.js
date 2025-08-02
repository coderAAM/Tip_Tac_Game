const boxes = document.querySelectorAll('.box');
const resetBtn = document.getElementById('reset_game');
const newGameButton=document.querySelector('#newBtn');
const massContainer= document.querySelector('.massContainer');
const msg = document.querySelector('.mass');

let turn = true;

    const winPatterns = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];
    const newBtn=document.querySelectorAll('#newBtn').innerHTML=resetBtn;
    const reset_game = () =>{
        turn=true;
        enableBox();
        massContainer.classList.remove('hide');
    }

    boxes.forEach((boxes) => {
        boxes.addEventListener("click", () =>{
            
            if(turn){
                boxes.innerHTML="O";
                boxes.style.color = "blue";
                turn = false;
            }else{
                  boxes.innerHTML="X";
                  boxes.style.color="yellow";
                 turn = true;
            }
            boxes.disabled = true;

            checkWinner();
        })
    })
    const disabledBox= ()=>{
        const allBoxes=document.querySelectorAll('.box');
        for(let box of allBoxes){
            box.disabled = true;
        }
    }
    const enableBox= ()=>{
        const allBoxes=document.querySelectorAll('.box');
        for(let box of allBoxes){
            box.disabled = false;
            box.innerHTML="";
            
        }
    }
    const showWinner= (winner) =>{
        massContainer.innerText=`Congratulations! winner is${winner}`;
        massContainer.classList.remove('hide');
        disabledBox();
    }

    const checkWinner = () => {
        for(let pattern of winPatterns){
            let post1= boxes[pattern[0]].innerText;
            let post2= boxes[pattern[1]].innerText;
            let post3= boxes[pattern[2]].innerText;
            if(post1 != "" && post2 != "" && post3 != ""){
                if(post1 === post2 && post2 === post3){
                    
                    showWinner(post1);
                }
            }
        }
    }

    newGameButton.addEventListener("click", resetBtn)
    resetBtn.addEventListener("click", resetBtn)