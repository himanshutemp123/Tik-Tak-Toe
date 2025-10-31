let boxes=document.querySelectorAll(".box");
let reset=document.querySelector(".reset");
let img=document.querySelector(".img");
let msg=document.querySelector(".msg");
let body=document.querySelector("body");

let turn=true;
const win=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [6,4,2],
];

boxes.forEach((box)=>{                       //new
    box.addEventListener("click",()=>{
        console.log("box is clicked");
        if(turn==true){turn=false;
            box.innerText="X"
        }
        else{turn=true;
            box.innerText="O"
        }
        box.disabled=true;                     //new
        checkWinner();
    });
});



let checkWinner = () => {                      //winner check
    for(let pattern of win){
        let p1=boxes[pattern[0]].innerText;
        let p2=boxes[pattern[1]].innerText;
        let p3=boxes[pattern[2]].innerText;

    if(p1!="" && p2!="" && p3!=""){
        if(p1==p2 && p2==p3){
            console.log(`${p1} is winner`);
            boxes.forEach(box=>box.disabled=true);
            img.style.backgroundImage="url('winner.gif')";
            img.style.backgroundSize="cover";
            msg.innerText=`Congratulations ${p1}`;
            body.style.backgroundColor="#FCFEFC"
            

        }
    }
}
};









reset.addEventListener("click",()=>{               //reset
    boxes.forEach((box)=>{
        box.innerText="";
        box.disabled=false;
        img.style.backgroundImage="url('bgimg.png')";
        body.style.backgroundColor="#ef476f";
    });
});







