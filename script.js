console.log("Portfolio Loaded Successfully");

// Text typing animation
const texts = [
    // "AI & DS Engineer",
    "Java Developer",
    "Web Developer"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {

    if(count === texts.length){
        count = 0;
    }

    currentText = texts[count];
    letter = currentText.slice(0, ++index);

    document.getElementById("typing").textContent = letter;

    if(letter.length === currentText.length){
        count++;
        index = 0;
        setTimeout(type, 1200);
    }
    else{
        setTimeout(type, 100);
    }

})();


// HumBurger menu
const menuToggle =
document.getElementById("menu-toggle");

const navLinks =
document.getElementById("nav-links");

menuToggle.addEventListener("click", ()=>{

    navLinks.classList.toggle("active");

});