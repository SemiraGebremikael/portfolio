const find = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const read = (key, fallback = '') => {
  try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; }
};
function save(key, value) {
  try { localStorage.setItem(key, value); return true; } catch { return false; }
}
const topics = ['HTML','CSS','JavaScript'];
const quizzes = [
 ['Which tag creates a numbered list?', ['<ul>','<ol>','<li>'],1,'An ordered list numbers its items. A ul creates an unordered list and li marks one item.'],
 ['Which declaration turns a container into a grid?', ['display: grid','grid: true','position: grid'],0,'The display property sets the layout mode for the container’s children.'],
 ['Which method listens for a button click?', ['querySelector','createElement','addEventListener'],2,'Use addEventListener with the event name click and a callback function.']
];
const lessons = all('[id^="lesson-"]');
function refresh() {
  const done = topics.map((_,i)=>lessons.length ? lessons[i].querySelector('input')?.checked : read('eduempire.lesson-'+(i+1))==='true');
  const completed = done.filter(Boolean).length;
  const passed = topics.filter((_,i)=>read('edu.quiz.'+i)==='passed').length;
  const next = done.indexOf(false);
  if(find('#resume')){
    const percent = Math.round(completed / topics.length * 100);
    find('#ring').style.setProperty('--value',percent+'%');
    find('#ring').textContent=percent+'%';
    find('#courseCount').textContent=completed+' of 3 exercises complete';
    find('#quizCount').textContent=passed+' of 3 quizzes passed';
    find('#resume').textContent=(next<0?'Review lessons':completed?'Continue with '+topics[next]:'Start learning')+' →';
    find('#resume').href='courses-details.html#lesson-'+(next<0?1:next+1);
  }
  all('#courses article').forEach((card,i)=>{
    const label=card.querySelector('.tag');
    label.textContent=done[i]?'✓ Exercise complete':'0'+(i+1)+'   /   '+topics[i];
    card.querySelector('a').textContent=done[i]?'Review lesson →':'Open lesson →';
  });
  if(find('#summary')) find('#summary').textContent=completed+' of 3 exercises complete · '+passed+' of 3 quizzes passed';
}
all('#courses article').forEach(card=>card.insertAdjacentHTML('afterbegin','<div class="tag"></div>'));
if(lessons.length) find('h1').insertAdjacentHTML('afterend','<div id="summary" role="status"></div><div class="row jumps">'+topics.map((t,i)=>'<a href="#lesson-'+(i+1)+'">'+t+'</a>').join('')+'</div>');
lessons.forEach((lesson,i)=>{
 const [question,options,correct,why]=quizzes[i];
 const key='eduempire.'+lesson.id;
 lesson.insertAdjacentHTML('beforeend','<div class="quiz"><small>Knowledge check</small><h3>'+question+'</h3><div class="row"></div><p role="status"></p></div><label>My notes<textarea rows="3" placeholder="What did you learn?"></textarea></label><p class="noteStatus" role="status"></p><div class="row between"><label><input type="checkbox"> Exercise complete</label><a href="'+(i===2?'index.html#courses':'#lesson-'+(i+2))+'">'+(i===2?'My overview':'Next lesson')+' →</a></div>');
 const note=lesson.querySelector('textarea');
 note.value=read(key+'.notes');
 note.oninput=()=>lesson.querySelector('.noteStatus').textContent=save(key+'.notes',note.value)?'Saved on this device':'Storage unavailable';
 const box=lesson.querySelector('input');
 box.checked=read(key)==='true';
 box.onchange=()=>{save(key,box.checked);refresh()};
 const quiz=lesson.querySelector('.quiz');
 const result=quiz.querySelector('p');
 const qkey='edu.quiz.'+i;
 options.forEach((text,index)=>{
   const button=document.createElement('button');
   button.textContent=text;
   button.onclick=()=>{
     for(const b of quiz.querySelectorAll('button')) b.removeAttribute('data-result');
     const ok=index===correct;
     button.dataset.result=ok?'right':'wrong';
     result.textContent=ok?'Correct! '+why:'Try again. '+why;
     if(ok) save(qkey,'passed');
     refresh();
   };
   quiz.querySelector('.row').append(button);
   if(index===correct && read(qkey)==='passed')button.click();
 });
});
window.addEventListener('pageshow',refresh);
refresh();
