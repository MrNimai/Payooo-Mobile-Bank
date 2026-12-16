document.getElementById('add-money-btn').addEventListener('click', function() {
    const bankAccount = getValueFromInput("add-money-bank")
    if (bankAccount == "Select Bank") {
        alert("Please select a bank account");
        return;


    };
  const accountNumber = getValueFromInput("add-money-number");  
  if (accountNumber.length != 11) {
    alert("Please enter a valid 11-digit account number");
    return;

  }
  const amount = getValueFromInput("add-money-amount"); 
  const newBalance = getBalance() + Number(amount);
  const pin = getValueFromInput("add-money-pin");
  if (pin == 1234) {
    alert(`Money added successfully!`);
             setBalance(newBalance);
  }
  else {
    alert("Incorrect pin");
    return
  }
})