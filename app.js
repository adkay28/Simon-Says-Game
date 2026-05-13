let btns = ["red", "orange", "yellow", "blue"];
let game = [];
let user = [];
let maxScore = 0;

let start = false;
let level = 0;
document.addEventListener("keypress", function(){
    if(start == false){
        start = true;
        levelUp();
    }
})

function levelUp(){
    level++;
    user = [];
    let heading = document.querySelector("h2");
    heading.innerText = `Level ${level}`;
    let ranNo = Math.floor(Math.random()*4);
    let randCol = btns[ranNo];
    console.log(randCol); 
    game.push(randCol);
    let div = document.querySelector(`.${randCol}`);
    flash(div);
}

function flash(color){
    color.classList.add("flash");
    setTimeout(function(){
        color.classList.remove("flash");
    }, 200);
}

let allBtns = document.querySelectorAll(".btn");
for(let btns of allBtns){
    btns.addEventListener("click", btnPress);
}

function btnPress(){
    let btn = this;
    flash(btn);

    let color = btn.getAttribute("id");
    user.push(color);
    let currLev = user.length;
    if(user[currLev-1] === game[currLev-1]){
        if(user.length == game.length)    setTimeout(levelUp, 500);
    }
    else{
        document.body.style.backgroundColor = "grey";
        setTimeout(function(){
            document.body.style.backgroundColor = "white";
        }, 300);
        game = [];
        user = [];
        start = false;
        let heading = document.querySelector("h2");
        maxScore = Math.max(maxScore, level);
        heading.innerHTML = `Game Over! Your score is ${level} <br> Highest Score = ${maxScore} <br> Press any Key to Restart`;
        level = 0;
    }
}