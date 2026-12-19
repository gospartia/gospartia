const button = document.getElementById("scanButton");
const input = document.getElementById("scanInput");
const ready = document.getElementById("readyText");
const elapsed = document.getElementById("elapsed");
const message = document.getElementById("scanMessage");
const bars = document.getElementById("bars");
for(let i=0;i<20;i++){const bar=document.createElement("i");bars.appendChild(bar)}
let timer=null, started=0;
button.addEventListener("click",()=>{
  if(timer) return;
  started=Date.now();
  let count=0;
  button.textContent="SCANNING ...";
  message.textContent="RUNNING LOCAL DEMONSTRATION // NO NETWORK ACCESS";
  const cells=[...bars.children];
  timer=setInterval(()=>{
    count++;
    const seconds=Math.floor((Date.now()-started)/1000);
    elapsed.textContent=`00:${String(seconds%60).padStart(2,"0")} ELAPSED`;
    ready.textContent=`READY ${String(Math.min(count*57,1098)).padStart(4,"0")} / 1098`;
    cells.forEach((cell,index)=>cell.classList.toggle("active",index<(count%21)));
    if(count>=20){
      clearInterval(timer);timer=null;
      ready.textContent="READY 1098 / 1098";
      elapsed.textContent=`00:${String(Math.floor((Date.now()-started)/1000)).padStart(2,"0")} ELAPSED`;
      button.innerHTML='SCAN <span>→</span>';
      message.textContent="DEMO COMPLETE // NO PERSONAL DATA COLLECTED";
      cells.forEach(cell=>cell.classList.add("active"));
    }
  },180);
});
input.addEventListener("keydown",e=>{if(e.key==="Enter")button.click()});
