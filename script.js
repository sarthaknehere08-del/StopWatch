let startbtn = document.querySelector("#startbtn");
let ResetBtn = document.querySelector("#ResetBtn");
let Sec = document.querySelector("#Sec");
let MiliSec = document.querySelector("#MiliSec");
let Min = document.querySelector("#Min");
let Hrs = document.querySelector("#Hrs");

let ms = 1;
let s = 1;
let m = 1;
let h = 1;
let isBtn = true;
let Timer;

startbtn.addEventListener("click" , () => {
    if(isBtn){
        Timer = setInterval(() => {
            MiliSec.textContent =`${ms}`;
            ms++;

        if(ms === 100){
            ms = 0;
            Sec.textContent =`${s}`;
            s++;
        
            if(s === 60){
                s = 0;
                Min.textContent =`${m}`;
                m++;
            
                if(m === 60){
                m = 0;
                Hrs.textContent =`${h}`;
                h++;
            }
        }
        }
    } , 10);

    startbtn.textContent = "STOP";
    isBtn = false;
    }

    else{
        clearInterval(Timer);
        startbtn.textContent = "START";   
        isBtn = true; 
    }  
});

ResetBtn.addEventListener("click" , () => {
    if(isBtn){
        ms = 1;
        s = 1;
        m = 1;
        h = 1;

        MiliSec.textContent ="00";
        Sec.textContent ="00";
        Hrs.textContent ="00";
        Min.textContent ="00";
    }
    else{
        alert("Kindly Stop Your StopWatch");
    }
});
