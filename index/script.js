/* TYPING EFFECT */
const text = "Full Stack Developer | Java | Problem Solver";
let i = 0;

function typing(){
    if(i < text.length){
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typing,80);
    }
}
typing();

/* SCROLL REVEAL ANIMATION */
const elements = document.querySelectorAll("section, .card");

function reveal(){
    elements.forEach(el => {
        const top = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if(top < windowHeight - 100){
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        } else {
            el.style.opacity = "0";
            el.style.transform = "translateY(40px)";
        }
    });
}

window.addEventListener("scroll", reveal);
reveal();