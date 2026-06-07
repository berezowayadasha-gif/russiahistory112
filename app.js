
const container=document.getElementById('events');
function render(list){
container.innerHTML='';
list.forEach(e=>{
container.innerHTML+=`<div class="event">
<div class="year">${e.year}</div>
<h3>${e.title}</h3>
<p>${e.description}</p>
</div>`;
});
}
render(events);

document.getElementById('search').addEventListener('input',e=>{
const q=e.target.value.toLowerCase();
render(events.filter(x=>x.title.toLowerCase().includes(q)||x.description.toLowerCase().includes(q)));
});
