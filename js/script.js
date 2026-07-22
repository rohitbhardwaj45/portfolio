var typed = new Typed("#typing", {

    strings: [
        "Python Developer",
        "AI Engineer",
        "Machine Learning Enthusiast",
        "Data Science Learner",
        "Flask Developer"
    ],

    typeSpeed: 60,

    backSpeed: 40,

    backDelay: 1500,

    loop: true

});
window.addEventListener("scroll",()=>{

let winScroll=document.documentElement.scrollTop;

let height=document.documentElement.scrollHeight-document.documentElement.clientHeight;

let scrolled=(winScroll/height)*100;

document.getElementById("progress").style.width=scrolled+"%";

});