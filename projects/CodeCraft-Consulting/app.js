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
