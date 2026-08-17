let number = document.getElementById("number");
let btn = document.getElementById("btn");

btn.addEventListener("click", function() {

    let randomNumber = Math.floor(Math.random() * 100) + 1;

    number.innerText = randomNumber;

});











