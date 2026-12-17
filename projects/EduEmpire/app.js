const lessons = document.querySelectorAll('[id^="lesson-"]');
const statusLine = document.createElement('p');
statusLine.setAttribute('role','status');
document.querySelector('h1').after(statusLine);
function update() {
  const count = document.querySelectorAll('input:checked').length;
  statusLine.textContent = count + ' of ' + lessons.length + ' exercises completed';
}
for (const lesson of lessons) {
  const key = 'eduempire.' + lesson.id;
  const label = document.createElement('label');
  const box = document.createElement('input');
  box.type = 'checkbox';
  try { box.checked = localStorage.getItem(key) === 'true'; } catch {}
  box.onchange = () => {
    try { localStorage.setItem(key, String(box.checked)); } catch {}
    update();
  };
  label.append(box, ' Mark exercise complete');
  lesson.append(label);
}
update();
