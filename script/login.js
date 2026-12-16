document.getElementById("login-btn").addEventListener("click", function() {
    //getting the value of input number
   const inputnumber = document.getElementById("input-number")
    const contactNumber = inputnumber.value
    console.log(contactNumber);

    //getting the value of input password
    const inputPin = document.getElementById("input-pin")
    const pin = inputPin.value
    console.log(pin)
    //matching the contact number and pin with the stored values
    if (contactNumber== 1234567890 && pin== 1234) {
        alert("Login successful")
        window.location.href = "index.html"
    }
    else{
        alert("Invalid contact number or pin")
        return
    }
})