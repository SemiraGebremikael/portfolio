const servings = document.querySelector('#servings');
const list = document.querySelector('#recept ul');
const original = list.innerHTML;
servings.parentElement.hidden = false;
servings.onchange = () => {
  list.innerHTML = original.replace(/\d+/g, n => (Number(n)*servings.value/4).toLocaleString('sv-SE'));
};
