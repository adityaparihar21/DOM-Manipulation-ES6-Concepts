const counter = document.getElementById('counter');
const btnIncrement = document.getElementById('btn-increment');
const btnDecrement = document.getElementById('btn-decrement');
const btnReset = document.getElementById('btn-reset');

let count = 0;

function updateDisplay() {
    counter.textContent = count;
    counter.classList.remove('negative');
    if (count < 0) {
        counter.classList.add('negative');
    }
    counter.classList.add('animate');
    setTimeout(() => {
        counter.classList.remove('animate');
    }, 150);
}

btnIncrement.addEventListener('click', () => {
    count++;
    updateDisplay();
});

btnDecrement.addEventListener('click', () => {
    count--;
    updateDisplay();
});

btnReset.addEventListener('click', () => {
    count = 0;
    updateDisplay();
});
