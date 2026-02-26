// script.js
// Add close buttons to existing items (if any)
function addCloseButtons() {
    const listItems = document.querySelectorAll('#myUL li');
    listItems.forEach(item => {
        if (!item.querySelector('.close')) {
            const span = document.createElement('span');
            span.className = 'close';
            span.innerHTML = '&times;';
            span.onclick = function(e) { e.stopPropagation(); this.parentElement.style.display = 'none'; };
            item.appendChild(span);
        }
    });
}

// Toggle checked state
document.getElementById('myUL').addEventListener('click', function(e) {
    if (e.target.tagName === 'LI') {
        e.target.classList.toggle('checked');
    }
});

// Add new task
function newElement() {
    const input = document.getElementById('myInput');
    const li = document.createElement('li');
    const text = document.createTextNode(input.value);
    li.appendChild(text);
    if (input.value === '') {
        alert('Please enter a task!');
        return;
    }
    document.getElementById('myUL').appendChild(li);
    input.value = '';
    addCloseButtons();
}
addCloseButtons(); // Initialize
