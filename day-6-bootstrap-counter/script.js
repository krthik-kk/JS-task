let count = 0;

const countEl = document.getElementById('count');
const incrementBtn = document.getElementById('increment');
const decrementBtn = document.getElementById('decrement');
const resetBtn = document.getElementById('reset');

// Increment
incrementBtn.addEventListener('click', () => {
    count++;
    countEl.innerText = count;
});

// Decrement
decrementBtn.addEventListener('click', () => {
    count--;
    countEl.innerText = count;
});

// Reset
resetBtn.addEventListener('click', () => {
    count = 0;
    countEl.innerText = count;
});
