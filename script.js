let boxes=document.querySelectorAll('.box');
let rb=document.querySelector("rst_btn");
let turn0=true;//playerx
let newGame=document.querySelector("#new");
let msgContainer=document.querySelector(".msg_cont");
let msg=document.querySelector("#msg");
let resetBtn=document.querySelector("#rst_btn");
 
const winpat=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5], 
    [6,7,8]
];
boxes.forEach((box)=>{
    box.addEventListener('click',()=>{
        if(turn0){
            box.innerText="0";
            turn0=false;
        }else{
            box.innerText="X";
            turn0=true;
        }
        box.disabled=true;
        checkWinner();
    });
});
const showWinner=()=>{
    msg.innerText=`Congratulations ,Winner is ${turn0 ? "X" : "0"}`;
    disableBoxes();
    msgContainer.classList.remove("hide");

}
const checkWinner=()=>{
    for(let pat of winpat){
        let pos1=boxes[pat[0]].innerText;
        let pos2=boxes[pat[1]].innerText;   
        let pos3=boxes[pat[2]].innerText;
        if(pos1!="" && pos2!=""&& pos3!=""){
            if(pos1===pos2 && pos2===pos3){
                console.log("Winner"+pos1);
                showWinner();
            }
        }
    }
};
const disableBoxes=()=>{
for(let box of boxes){
    box.disabled=true;
}
};
const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};
const resetGame=()=>{
    turn0=true;
    enableBoxes();
    msgContainer.classList.add("hide");

};
newGame.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);