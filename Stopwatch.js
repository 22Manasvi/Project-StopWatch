const display=document.getElementById("display")
const start=document.getElementById("start")
const stop=document.getElementById("stop")
const restart=document.getElementById("restart")
const laps=document.getElementById("laps")
const list=document.getElementById("list")

let hour=0;
let minutes=0;
let second=0;
let millisecond=0;
let timer=null;



start.addEventListener("click",()=>{

    if(timer!=null){
        return
    }

    timer=setInterval(()=>{
        millisecond++;

        if(millisecond==100){
            second++;
            millisecond=0;
        }

        if(second==60){
            minutes++;
            second=0;
        }

        if(minutes==60){
            hour++;
            minutes=0;
        }

        updateTimer()

    },10)
})

stop.addEventListener("click",()=>{
    clearInterval(timer);
    timer=null;
})

restart.addEventListener("click",()=>{
    clearInterval(timer);
    timer=null;

    hour=0;
    second=0;
    minutes=0;
    millisecond=0;

    list.innerHTML=""

    updateTimer()
})

laps.addEventListener("click",()=>{
    const li=document.createElement("li");
    li.innerText=display.innerText;
    list.appendChild(li)
})

function updateTimer(){
    let s=second<10?"0" + second:second;
    let h=hour<10?"0"+ hour:hour;
    let m=minutes<10?"0"+ minutes:minutes;
    let ms=millisecond<10?"0"+ millisecond:millisecond;
    display.innerText=`${h}:${m}:${s}:${ms}`
}