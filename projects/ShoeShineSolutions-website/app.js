const find = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const read = (key, fallback = '') => {
  try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; }
};
function save(key, value) {
  try { localStorage.setItem(key, value); return true; } catch { return false; }
}
const section = document.querySelector('#materials');
const categories = ['Canvas', 'Smooth leather', 'Suede'];
const cards = section.querySelectorAll('article');
const filters = document.createElement('div');
filters.className = 'controls';
section.querySelector('h2').after(filters);
for (const category of new Set(['All', ...categories])) {
  const button = document.createElement('button');
  button.textContent = category;
  button.setAttribute('aria-pressed', category === 'All');
  button.onclick = () => {
    for (const item of filters.children) item.setAttribute('aria-pressed', item === button);
    cards.forEach((card,i) => card.hidden = category !== 'All' && categories[i] !== category);
  };
  filters.append(button);
}
const routines={
 Canvas:['Soft brush, white cloth and mild soap','Brush loose dirt off the fabric.','Dab stains with a cloth barely dampened with dilute mild soap.','For scuffs, use a soft brush on the rubber edge only.','Blot with a clean damp cloth and air-dry in the shade.'],
 'Smooth leather':['Microfibre cloth and smooth leather cleaner','Wipe the leather with a soft dry cloth.','Use a small amount of suitable leather cleaner on a cloth.','Buff the scuff gently with a dry cloth. Avoid abrasives.','Let the surface dry naturally and buff with a clean cloth.'],
 Suede:['Suede brush and suede eraser','Let the shoes dry completely before brushing.','Lift dust with a dry suede brush. Avoid soap and water.','Rub the dry scuff lightly with a suede eraser.','Restore the nap with gentle strokes in one direction.']
};
const form=find('#care'), issue=find('#issue'), panel=find('#routine');
let currentKey;
function updateRoutine(){
 const checked=all('#steps input').map(el=>el.checked);
 const count=checked.filter(Boolean).length;
 find('#stepCount').textContent=count===checked.length?'Care complete ✓':count+' of '+checked.length+' steps done';
 find('.progress i').style.width=count/checked.length*100+'%';
 save(currentKey,JSON.stringify(checked));
}
function showPlan(){
 const material=form.elements.material.value;
 const [tools,first,clean,scuff,finish]=routines[material];
 const steps=['Remove the laces and place the shoes on a towel.',first,issue.selectedIndex===2?scuff:clean,finish];
 if(issue.selectedIndex===1)steps.splice(1,0,'Let mud dry away from heat. Tap the soles together outdoors to remove loose clumps.');
 currentKey='shoes.v1.'+material+'.'+issue.value;
 let done=[];
 try{done=JSON.parse(read(currentKey,'[]'))}catch{}
 find('#routineName').textContent=material+' · '+issue.value;
 find('#tools').textContent='You’ll need '+tools.toLowerCase()+'.';
 find('#steps').replaceChildren();
 steps.forEach((text,i)=>{
   const label=document.createElement('label');
   const box=document.createElement('input');
   box.type='checkbox';
   box.checked=!!done[i];
   box.onchange=updateRoutine;
   const span=document.createElement('span');
   span.textContent=text;
   label.append(box,span);
   find('#steps').append(label);
 });
 save('shoes.material',material);
 save('shoes.issue',issue.value);
 panel.hidden=false;
 updateRoutine();
}
form.onsubmit=event=>{
 event.preventDefault();
 showPlan();
 panel.focus({preventScroll:true});
 panel.scrollIntoView();
};
form.onchange=()=>panel.hidden=true;
find('#restart').onclick=()=>{
 all('#steps input').forEach(box=>box.checked=false);
 updateRoutine();
};
const lastMaterial=read('shoes.material');
if(Object.hasOwn(routines,lastMaterial)){
 form.elements.material.value=lastMaterial;
 issue.value=read('shoes.issue');
 showPlan();
}
