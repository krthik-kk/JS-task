let count = 0;

const countEl = document.getElementById('count');
const incrementBtn = document.getElementById('increment');
const decrementBtn = document.getElementById('decrement');
const resetBtn = document.getElementById('reset');

incrementBtn.addEventListener('click', () => {
    count++;
    countEl.innerText = count;
});

decrementBtn.addEventListener('click', () => {
    count--;
    countEl.innerText = count;
});

resetBtn.addEventListener('click', () => {
    count = 0;
    countEl.innerText = count;
});
