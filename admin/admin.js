const KEY='royal-ludo-state';
const DEFAULT={status:'ready',turn:0,dice:1,paused:false,winner:null,players:[{name:'Red',color:'red',tokens:[-1,-1,-1,-1]},{name:'Blue',color:'blue',tokens:[-1,-1,-1,-1]},{name:'Green',color:'green',tokens:[-1,-1,-1,-1]},{name:'Yellow',color:'yellow',tokens:[-1,-1,-1,-1]}],diceMode:'random'};
const load=()=>JSON.parse(localStorage.getItem(KEY)||'null')||structuredClone(DEFAULT);
let state=load();
const save=()=>localStorage.setItem(KEY,JSON.stringify(state));
const editor=document.querySelector('#playerEditor');
function render(){
 editor.innerHTML=state.players.map((p,i)=>`<div class="editor-row"><input data-i="${i}" value="${p.name}" maxlength="16"><button data-remove="${i}" class="secondary-btn">X</button></div>`).join('');
 document.querySelector('#gameStatus').textContent=state.winner?'Winner':state.paused?'Paused':state.status==='playing'?'Running':'Ready';
 document.querySelector('#adminTurn').textContent=state.players[state.turn]?.name||'—';
 document.querySelector('#pauseBtn').textContent=state.paused?'Resume':'Pause';
 document.querySelector('#diceMode').value=state.diceMode||'random';
 document.querySelector('#liveState').textContent=JSON.stringify(state,null,2);
}
editor.addEventListener('input',e=>{if(!e.target.dataset.i)return;state.players[Number(e.target.dataset.i)].name=e.target.value;save();render();});
editor.addEventListener('click',e=>{const i=e.target.dataset.remove;if(i===undefined)return;const p=state.players[Number(i)];p.name=p.name;save();render();});
document.querySelector('#diceMode').addEventListener('change',e=>{state.diceMode=e.target.value;save();render();});
document.querySelector('#startBtn').addEventListener('click',()=>{state.status='playing';state.paused=false;state.winner=null;save();render();});
document.querySelector('#pauseBtn').addEventListener('click',()=>{state.paused=!state.paused;save();render();});
document.querySelector('#resetBtn').addEventListener('click',()=>{state=structuredClone(DEFAULT);save();render();});
window.addEventListener('storage',()=>{state=load();render();});
render();
