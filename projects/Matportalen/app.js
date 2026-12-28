const find = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const read = (key, fallback = '') => {
  try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; }
};
function save(key, value) {
  try { localStorage.setItem(key, value); return true; } catch { return false; }
}
const pantry = all('#recept ul li').map(el=>el.textContent).flatMap(line=>line.split(/, | och (?=\d)/));
const portions=find('#servings');
portions.parentElement.hidden=false;
portions.value=read('mat.portioner','4');
const list=find('#recept ul');
list.setAttribute('aria-label','Inköpslista');
list.insertAdjacentHTML('afterend','<div class="row between"><b id="bought" role="status"></b><button id="clearCart">Avmarkera alla</button></div>');
function updateCart(){
 const boxes=all('#recept ul input');
 find('#bought').textContent=boxes.filter(el=>el.checked).length+' av '+boxes.length+' klara';
}
function scaleRecipe(){
 save('mat.portioner',portions.value);
 list.replaceChildren();
 pantry.forEach((ingredient,i)=>{
  const li=document.createElement('li'),label=document.createElement('label'),box=document.createElement('input'),text=document.createElement('span');
  text.textContent=ingredient.replace(/\d+/g,n=>(Number(n)*portions.value/4).toLocaleString('sv-SE'));
  const key='mat.list.v1.'+i;
  box.type='checkbox';
  box.checked=read(key)==='true';
  box.onchange=()=>{save(key,box.checked);updateCart()};
  label.append(box,text);
  li.append(label);
  list.append(li);
 });
 updateCart();
}
portions.onchange=scaleRecipe;
find('#clearCart').onclick=()=>all('#recept ul input:checked').forEach(el=>el.click());
scaleRecipe();
const gallery=find('#artiklar');
gallery.querySelector('h2').textContent='Hitta din middag';
gallery.querySelector('h2').insertAdjacentHTML('afterend','<div class="toolbar"><input type="search" id="search" aria-label="Sök recept" placeholder="Sök bland recepten …"><select aria-label="Välj kategori" id="category"><option>Alla kategorier</option><option>Kyckling</option><option>Kött</option><option>Vegetariskt</option></select><button id="favorites" aria-pressed="false"></button></div><p role="status" id="matches"></p>');
gallery.querySelector('.grid').insertAdjacentHTML('afterbegin','<article><img src="images/ladning-image.jpg" alt=""><h3>Jordnötsgryta med kyckling och spenat</h3><p><a href="#recept">Visa recept och inköpslista ↓</a></p></article>');
const types=['Kyckling','Kött','Kött','Kött','Kyckling','Kyckling','Vegetariskt'];
const cards=all('#artiklar article');
const favorites=find('#favorites'),search=find('#search'),category=find('#category');
const saved=cards.map((_,i)=>read('mat.fav.'+i)==='true');
function filterMeals(){
 const only=favorites.getAttribute('aria-pressed')==='true';
 favorites.textContent='♥ Sparade ('+saved.filter(Boolean).length+')';
 const term=search.value.toLocaleLowerCase('sv').trim();
 cards.forEach((card,i)=>{
  const name=card.querySelector('h3').textContent;
  card.hidden=(only&&!saved[i])||(category.selectedIndex>0&&types[i]!==category.value)||!name.toLocaleLowerCase('sv').includes(term);
  const button=card.querySelector('button');
  button.textContent=saved[i]?'♥':'♡';
  button.setAttribute('aria-label',(saved[i]?'Ta bort från sparade: ':'Spara: ')+name);
  button.setAttribute('aria-pressed',saved[i]);
 });
 find('#star').textContent=saved[0]?'♥ Sparat':'♡ Spara';
 find('#star').setAttribute('aria-pressed',saved[0]);
 const count=cards.filter(c=>!c.hidden).length;
 find('#matches').textContent=count?count+' recept':'Inga träffar. Prova ett annat sökord eller ändra filtren.';
}
function toggleMeal(i){
 saved[i]=!saved[i];
 save('mat.fav.'+i,saved[i]);
 filterMeals();
}
cards.forEach((card,i)=>{
 const btn=document.createElement('button');
 btn.onclick=()=>toggleMeal(i);
 card.append(btn);
 card.querySelector('h3').insertAdjacentHTML('beforebegin','<small>'+types[i]+'</small>');
});
find('#star').onclick=()=>toggleMeal(0);
favorites.onclick=()=>{
 favorites.setAttribute('aria-pressed',favorites.getAttribute('aria-pressed')!=='true');
 filterMeals();
};
search.oninput=category.onchange=filterMeals;
filterMeals();
