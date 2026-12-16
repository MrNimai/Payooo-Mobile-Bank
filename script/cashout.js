// New model
document.getElementById('cashout-btn').addEventListener('click', function() {
    //1.Get the Agent Number from the input field & Validate it
   
    const cashoutNumber  = getValueFromInput("cashout-number");
    console.log(cashoutNumber);

    //2.Get the agent number from the input field & validate it & Convert it to a number
    const cashoutAmount = getValueFromInput("cashout-amount");

    //3.Get the current balance from the input field & validate it & Convert it to a number
   
    const balance = getBalance();

    //4.Calculate new balance after cashout
    const newBalance =Number(balance) - Number(cashoutAmount);  
    if (newBalance < 0) {
        alert("Insufficient funds");
        return 
    }
    //5.Get the pin from the input field & verify it
    const pin = getValueFromInput("cashout-pin");
    if (pin === "1234") {
        //5.1- If the pin is correct, show an alert with the new balance and update the balance field
        alert(`Cashout successful!`);
        setBalance(newBalance);
    } else {
        //5.2- If the pin is incorrect, show an alert with an error message
        alert("Incorrect pin");
    }
}

)
/* old model
document.getElementById('cashout-btn').addEventListener('click', function() {
    //1.Get the Agent Number from the input field & Validate it
    const cashoutNumberInput = document.getElementById("cashout-number")
    const cashoutNumber  = cashoutNumberInput.value;
    console.log(cashoutNumber);
    //2.Get the agent number from the input field & validate it & Convert it to a number
    const cashoutAmountInput = document.getElementById("cashout-amount");
    const cashoutAmount = cashoutAmountInput.value;

    //3.Get the current balance from the input field & validate it & Convert it to a number
    const balanceElement = document.getElementById("balance");
    const balance = balanceElement.innerText;
    //4.Calculate new balance after cashout
    const newBalance =Number(balance) - Number(cashoutAmount);
    if (newBalance < 0) {
        alert("Insufficient funds");
        return;
    }
    //5.Get the pin from the input field & verify it
    const cashoutPinInput = document.getElementById("cashout-pin");
    const pin = cashoutPinInput.value;
    if (pin === "1234") {
        //5.1- If the pin is correct, show an alert with the new balance and update the balance field
        alert(`Cashout successful! New balance: ${newBalance}`);
        balanceElement.innerText = newBalance;
    } else {
        //5.2- If the pin is incorrect, show an alert with an error message
        alert("Incorrect pin");
    }

})
*/