const find = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const read = (key, fallback = '') => {
  try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; }
};
function save(key, value) {
  try { localStorage.setItem(key, value); return true; } catch { return false; }
}
const section = document.querySelector('#Portfolio');
const categories = ['Development', 'Support', 'Design', 'Design', 'Support', 'Design', 'Development', 'Design'];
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
const themes=[['Mint','#b1f5ce'],['Lilac','#cebdff'],['Apricot','#ffb27b'],['Sky','#97d8ff']];
const samples=[['Objects for everyday living.','Shop collection'],['Selected creative work.','View projects'],['A studio for new ideas.','Our services']];
const fields=['client','type','pages'].map(id=>find('#'+id));
const [client,type,pages]=fields;
const features=all('#builder input[type=checkbox]');
const key='codecraft.brief.v1';
let state={};
try { state=JSON.parse(read(key,'{}')) || {}; } catch {}
let palette=themes[state.palette]?Number(state.palette):0;
for(const el of fields) if(state[el.id]!=null)el.value=state[el.id];
for(const el of features)el.checked=state.extras?.includes(el.value) || false;
const group=find('#mock g');
for(let i=0;i<13;i++){
 const ring=document.createElementNS('http://www.w3.org/2000/svg','ellipse');
 ring.setAttribute('rx','91');
 ring.setAttribute('ry','44');
 ring.setAttribute('transform','rotate('+i*13+')');
 group.append(ring);
}
for(const parent of all('#themes,#choices')){
 themes.forEach(([name,color],i)=>{
  const button=document.createElement('button');
  button.setAttribute('aria-label',name);
  button.title=name;
  button.style.background=color;
  button.onclick=()=>{palette=i;renderBrief()};
  parent.append(button);
 });
}
let brief;
function renderBrief(){
 const brand=client.value.trim()||'Forma';
 const extras=features.filter(el=>el.checked).map(el=>el.value);
 const [name,color]=themes[palette];
 const [title,cta]=samples[type.selectedIndex];
 find('#brandName').textContent=brand;
 find('#headline').textContent=title;
 find('#mockCTA').textContent=cta+' →';
 find('#mock').style.setProperty('--tone',color);
 all('#themes button,#choices button').forEach((el,i)=>el.setAttribute('aria-pressed',i%themes.length===palette));
 find('#clientSummary').textContent=brand;
 const scope=type.value+' · '+pages.value+(pages.value==='1'?' page':' pages')+' · '+name+' '+color;
 find('#scope').textContent=scope;
 find('#addons').textContent=['Responsive design',...extras].join(' + ');
 brief=[brand,scope,find('#addons').textContent,'Sample headline: '+title,'Call to action: '+cta].join('\n');
 save(key,JSON.stringify({client:client.value,type:type.value,pages:pages.value,palette,extras}));
}
find('#builder').oninput=renderBrief;
find('#export').onclick=()=>{
 const link=document.createElement('a');
 link.href=URL.createObjectURL(new Blob([brief],{type:'text/plain;charset=utf-8'}));
 link.download='CodeCraft-brief.txt';
 link.click();
 setTimeout(()=>URL.revokeObjectURL(link.href),3000);
};
renderBrief();
