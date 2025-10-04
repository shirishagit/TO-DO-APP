const List = document.getElementById('todo-list');
const Form = document.getElementById('todo-form');

Form.addEventListener('submit', function(event) {

    event.preventDefault();
    const Input = document.getElementById('todo-input');
    const task = Input.value.trim();
    if (task !== '') {
        const listItem = document.createElement('li');
        listItem.textContent = task;
        List.appendChild(listItem);
        let span = document.createElement('span');
        span.innerHTML = "\u00D7"; 
        listItem.appendChild(span);
        savedata();
        
    }
       Input.value = '';
});
List.addEventListener('click', function(event) {
    if (event.target.tagName === 'LI') {
        event.target.classList.toggle('checked');
    } else if (event.target.tagName === 'SPAN') {
        const li = event.target.parentElement;
        List.removeChild(li);
    }
    savedata();
   
},false);

function savedata(){
    localStorage.setItem("data",List.innerHTML);
}
function showdata(){
    List.innerHTML=localStorage.getItem("data");
    preventDefault();
}
showdata();
