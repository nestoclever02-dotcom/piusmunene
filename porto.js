// Dark mode

const toggle = document.getElementById("modeToggle");

toggle.onclick = function(){

document.body.classList.toggle("dark");

}

// Contact form message

document.getElementById("contactForm")
.addEventListener("submit", function(e){

e.preventDefault();

document.getElementById("msg").innerText =
"Message sent successfully!";

});