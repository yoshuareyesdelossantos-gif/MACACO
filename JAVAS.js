const billInput = document.getElementById('bill');
const peopleInput = document.getElementById('people');
const customTip = document.getElementById('custom-tip');
const tipBtns = document.querySelectorAll('.tip-btn');
const tipAmountDisplay = document.getElementById('tip-amount');
const totalAmountDisplay = document.getElementById('total-amount');
const resetBtn = document.getElementById('reset-btn');
const errorMsg = document.getElementById('error-people');

let billValue = 0;
let tipPercent = 0;
let peopleValue = 1;

function calculate() {
    if (peopleValue >= 1) {
        errorMsg.style.display = 'none';
        peopleInput.style.borderColor = 'transparent';

        let tipAmount = (billValue * tipPercent) / 100 / peopleValue;
        let total = (billValue / peopleValue) + tipAmount;

        tipAmountDisplay.innerText = `$${tipAmount.toFixed(2)}`;
        totalAmountDisplay.innerText = `$${total.toFixed(2)}`;
        resetBtn.disabled = false;
    } else {
        errorMsg.style.display = 'block';
        peopleInput.style.borderColor = 'orange';
    }
}

billInput.addEventListener('input', () => {
    billValue = parseFloat(billInput.value) || 0;
    calculate();
});

tipBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tipBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        tipPercent = parseFloat(btn.dataset.percent);
        customTip.value = '';
        calculate();
    });
});

customTip.addEventListener('input', () => {
    tipBtns.forEach(b => b.classList.remove('active'));
    tipPercent = parseFloat(customTip.value) || 0;
    calculate();
});

peopleInput.addEventListener('input', () => {
    peopleValue = parseInt(peopleInput.value) || 0;
    calculate();
});

resetBtn.addEventListener('click', () => {
    billInput.value = '';
    peopleInput.value = '';
    customTip.value = '';
    tipAmountDisplay.innerText = '$0.00';
    totalAmountDisplay.innerText = '$0.00';
    tipBtns.forEach(b => b.classList.remove('active'));
    resetBtn.disabled = true;
});