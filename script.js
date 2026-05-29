function validateForm(event) {
  event.preventDefault()
  
  var name = document.getElementById("u_name").value;
  var guess = document.getElementById("u_guess").value;
  var ok = true

  if (name == "") {
    document.getElementById("error_name").textContent = "Please Enter your name.."
    document.getElementById("error_name").style.color = "Tomato"
    ok= false
  } 
  else {
    document.getElementById("error_name").textContent = "Good choice of name!!"
    document.getElementById("error_name").style.color="green"
  }

  if (guess == "") {
    document.getElementById("error_guess").textContent = "Please Enter your number.."
    document.getElementById("error_guess").style.color = "Tomato"
    ok = false
  } 
  else {
    document.getElementById("error_guess").textContent = "Good choice of number!!"
    document.getElementById("error_guess").style.color="green"
  }

  if (ok == true) {
    let numbers = [1,2,3,4,5]
    var computer_guess = Math.floor(Math.random() * numbers.length) + 1
    if (guess == computer_guess) {
      document.getElementById("result").textContent = name + " You win!!"
      document.getElementById("result").style.color="orange"
    }
    else {
      document.getElementById("c_guess").textContent = "Computer chooses : " + computer_guess
      document.getElementById("result").textContent = name + ", Sorry better luck next time!!"
      document.getElementById("result").style.color="orange"
    }
  }
 
}