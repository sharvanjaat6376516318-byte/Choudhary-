const KEY='royal-ludo-state';
const COLORS=[['Red','red','#ed3d48'],['Blue','blue','#3984d7'],['Green','green','#24a56a'],['Yellow','yellow','#f1b82d']];
const DEFAULT={status:'ready',turn:0,dice:1,paused:false,winner:null,players:COLORS.map((c,i)=>({name:c[0],color:c[1],tokens:[-1,-1,-1,-1]})),diceMode:'random'};
const load=()=>JSON.parse(localStorage.getItem(KEY)||'null')||structuredClone(DEFAULT);
let state=load();
const save=()=>{localStorage.setItem(KEY,JSON.stringify(state));};
const board=document.querySelector('#board');

function buildBoard(){
 board.innerHTML='';
 for(let r=0;r<15;r++) for(let c=0;c<15;c++){
  const cell=document.createElement('div');cell.className='cell';cell.dataset.r=r;cell.dataset.c=c;
  if(r<6&&c<6)cell.classList.add('red'); else if(r<6&&c>8)cell.classList.add('green'); else if(r>8&&c<6)cell.classList.add('blue'); else if(r>8&&c>8)cell.classList.add('yellow');
  if((r===7&&c>=1&&c<=5)||(c===7&&r>=1&&r<=5)||(r===7&&c>=9&&c<=13)||(c===7&&r>=9&&r<=13))cell.classList.add('path');
  board.appendChild(cell);
 }
 renderPieces();
}
function renderPieces(){
 document.querySelectorAll('.piece').forEach(x=>x.remove());
 state.players.forEach((p,pi)=>p.tokens.forEach((step,ti)=>{
  if(step<0)return; const cell=getBoardCell(pi,step); if(!cell)return;
  const piece=document.createElement('button');piece.className='piece';piece.textContent=ti+1;piece.dataset.player=pi;piece.dataset.token=ti;
  piece.style.cssText=`position:absolute;inset:14%;border:2px solid white;border-radius:50%;background:${COLORS[pi][2]};color:white;font-weight:bold;z-index:5;cursor:pointer`;cell.appendChild(piece);
 }));
}
function getBoardCell(pi,step){
 const paths=[[[6,1],[6,2],[6,3],[6,4],[6,5],[5,6],[4,6],[3,6],[2,6],[1,6],[0,6],[0,7],[0,8],[1,8],[2,8],[3,8],[4,8],[5,8],[6,9],[6,10],[6,11],[6,12],[6,13],[6,14],[7,14],[8,14],[8,13],[8,12],[8,11],[8,10],[8,9],[9,8],[10,8],[11,8],[12,8],[13,8],[14,8],[14,7],[14,6],[13,6],[12,6],[11,6],[10,6],[9,6],[8,5],[8,4],[8,3],[8,2],[8,1],[8,0],[7,0],[6,0]],[],[],[]];
 const starts=[[6,1],[1,8],[8,13],[13,6]];
 const offsets=[[0,0],[13,0],[26,0],[39,0]];
 const idx=(offsets[pi][0]+step)%52;
 const pos=step<52?paths[0][idx]:[7,7];
 return document.querySelector(`.cell[data-r="${pos[0]}"][data-c="${pos[1]}"]`);
}
function render(){
 document.querySelector('#dice').textContent=state.dice;
 document.querySelector('#turnName').textContent=state.players[state.turn]?.name||COLORS[state.turn][0];
 document.querySelector('#status').textContent=state.winner?`${state.winner} wins!`:state.paused?'Game paused':state.status==='ready'?'Roll the dice to begin':`${state.players[state.turn].name} roll or move`;
 document.querySelector('#rollBtn').disabled=state.paused||!!state.winner||state.status==='playing'&&state.dice===0;
 document.querySelector('#playersPanel').innerHTML=state.players.map((p,i)=>`<div class="player-row"><span class="player-dot" style="background:${COLORS[i][2]}"></span><strong>${p.name}</strong><span>${p.tokens.filter(t=>t>=57).length}/4 home</span></div>`).join('');
 renderPieces();
}
document.querySelector('#rollBtn').addEventListener('click',()=>{
 if(state.paused||state.winner)return;
 let dice=state.diceMode==='random'?Math.ceil(Math.random()*6):Number(state.diceMode);state.dice=dice;state.status='playing';
 save();render();
 document.querySelector('#status').textContent=`${dice} rolled — choose a token`;
});
board.addEventListener('click',e=>{const piece=e.target.closest('.piece');if(!piece)return;if(state.paused||state.winner)return;
 const pi=Number(piece.dataset.player),ti=Number(piece.dataset.token);if(pi!==state.turn)return;
 let step=state.players[pi].tokens[ti];if(step<0){if(state.dice!==6)return;step=0}else{if(step+state.dice>57)return;step+=state.dice}state.players[pi].tokens[ti]=step;
 if(state.players[pi].tokens.every(t=>t>=57))state.winner=state.players[pi].name;
 if(!state.winner&&state.dice!==6)state.turn=(state.turn+1)%4;state.status='playing';save();render();
});
document.querySelector('#resetBtn').addEventListener('click',()=>{state=structuredClone(DEFAULT);save();render();});
window.addEventListener('storage',()=>{state=load();render();});
buildBoard();render();
