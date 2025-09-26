let DAM = document.getElementById("DM");
let LIM = document.getElementById("LM");
let NAV = document.getElementById("main-nav");
let HERO_CONTENT = document.getElementById("hero-content");
let PA = document.getElementById("P");
let ex = document.getElementById("ex");
let timeline = document.querySelector(".timeline"); 
let hw2 = document.getElementById("hw2"); 
let hw22 = document.getElementById("hw22"); 
let hw222 = document.getElementById("hw222"); 
let formSection = document.querySelector("form"); 

DAM.addEventListener("click", function() {
    document.body.style.backgroundColor = "darkblue";
    document.body.style.setProperty("color", "white", "important");

    NAV.style.backgroundColor = "black";
    NAV.classList.remove("navbar-light");
    NAV.classList.add("navbar-dark");

    HERO_CONTENT.classList.remove("hero-light");
    HERO_CONTENT.classList.add("hero-dark");

    ex.classList.remove("hero-light");
    ex.classList.add("hero-dark");

    timeline.classList.add("dark-mode"); 
    hw2.classList.add("dark-mode");

    if(hw22) hw22.classList.add("dark-mode");
    if(hw222) hw222.classList.add("dark-mode");

    if(formSection) formSection.classList.add("form-dark");

    document.body.classList.add("dark-mode");


    PA.style.color = "white"; 
    DAM.classList.add("hide")
    LIM.classList.remove("hide")
});

LIM.addEventListener("click", function() {
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";

    NAV.classList.remove("navbar-dark");
    NAV.classList.add("navbar-light");
    NAV.style.backgroundColor = "white";

    HERO_CONTENT.classList.remove("hero-dark");
    HERO_CONTENT.classList.add("hero-light");

    ex.classList.remove("hero-dark");
    ex.classList.add("hero-light");

    timeline.classList.remove("dark-mode"); 
    hw2.classList.remove("dark-mode");

    if(hw22) hw22.classList.remove("dark-mode");
    if(hw222) hw222.classList.remove("dark-mode");
    if(formSection) formSection.classList.remove("form-dark");

        document.body.classList.remove("dark-mode");


    PA.style.color = "black";
   
    DAM.classList.remove("hide")
    LIM.classList.add("hide")
});
