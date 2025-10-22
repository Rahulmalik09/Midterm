// Function to calculate the square of a number and display the result
function calculateSquare() {
    const input = document.getElementById('numberInput');
    const resultScreen = document.getElementById('resultScreen');

    const number = parseFloat(input.value);

    if (isNaN(number)) {
        resultScreen.textContent = 'Please enter a valid number';
        return;
    }

    const square = number * number;
    resultScreen.textContent = `${number} squared is ${square}`;
}

// Wait for DOM to be fully loaded before setting up event listeners
document.addEventListener('DOMContentLoaded', function () {
    const enterButton = document.getElementById('enterButton');
    const numberInput = document.getElementById('numberInput');

    enterButton.addEventListener('click', calculateSquare);

    numberInput.addEventListener('keypress', function (event) {
        if (event.key === 'Enter') {
            calculateSquare();
        }
    });
});