const form = document.getElementById('todoForm');
const input = document.getElementById('input');
const category = document.getElementById('category');
const list = document.getElementById('list');
const countEl = document.getElementById('count');
const filterBtns = document.querySelectorAll('.filter');
const clearCompletedBtn = document.getElementById('clearCompleted');
const deleteAllBtn = document.getElementById('deleteAll');

let todos = JSON.parse(localStorage.getItem('tasker_v1')||'[]');
let filter = 'all';

function save(){ localStorage.setItem('tasker_v1', JSON.stringify(todos)); }
function uid(){ return Date.now().toString(36) + Math.random().toString(36).slice(2,6); }

function render(){
  list.innerHTML = '';
  const filtered = todos.filter(t=> filter==='all' ? true : filter==='active' ? !t.done : t.done);
  filtered.forEach((t)=>{
    const li = document.createElement('li'); li.className = 'todo-item' + (t.done? ' completed':'');
    li.innerHTML = `
      <div class="left">
        <div class="check ${t.done? 'done':''}" data-id="${t.id}">${t.done? '✓':''}</div>
        <div>
          <div class="text">${escapeHtml(t.text)}</div>
          <div class="meta"><span class="category">${t.category}</span> • ${new Date(t.created).toLocaleString()}</div>
        </div>
      </div>
      <div class="actions">
        <button class="del" data-del="${t.id}">✕</button>
      </div>
    `;
    list.appendChild(li);
  });
  countEl.textContent = `${todos.length} ${todos.length===1? 'item':'items'}`;
}

function escapeHtml(s){ return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'); }

form.addEventListener('submit',(e)=>{
  e.preventDefault();
  const v = input.value.trim(); if(!v) return;
  const newTask = { id: uid(), text: v, category: category.value, done:false, created: Date.now() };
  todos.unshift(newTask);
  input.value=''; save(); render();
});

list.addEventListener('click',(e)=>{
  const id = e.target.dataset.id;
  if(id){
    const idx = todos.findIndex(t=>t.id===id); if(idx>-1){ todos[idx].done = !todos[idx].done; save(); render(); }
    return;
  }
  const del = e.target.dataset.del;
  if(del){
    todos = todos.filter(t=>t.id!==del); save(); render(); return;
  }
});

filterBtns.forEach(b=> b.addEventListener('click', ()=>{
  filterBtns.forEach(x=>x.classList.remove('active'));
  b.classList.add('active'); filter = b.dataset.filter; render();
}));

clearCompletedBtn.addEventListener('click', ()=>{
  todos = todos.filter(t=>!t.done); save(); render();
});

deleteAllBtn.addEventListener('click', ()=>{
  if(confirm('Delete ALL tasks? This cannot be undone.')){ todos = []; save(); render(); }
});

render();
