const display = document.getElementById('display-section');
const buttons = document.querySelectorAll('#button-section button');

let currentValue = '';

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (value === 'DEL') {
            // Delete last character
            currentValue = currentValue.slice(0, -1);
        } else if (button.id === 'reset') {
            // Clear everything
            currentValue = '';
        } else if (button.id === 'equal') {
            // Calculate result
            try {
                const result = eval(currentValue.replace(/x/g, '*'));
                currentValue = result.toString();
            } catch {
                currentValue = 'Error';
            }
        } else {
            // Add numbers/operators
            currentValue += value;
        }

        // Update display
        display.textContent = currentValue;
    });
});
