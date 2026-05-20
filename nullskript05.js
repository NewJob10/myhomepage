let allImg = document.querySelectorAll("img");
let vor = document.querySelector(".vor");
let zurück = document.querySelector(".zurück");
let leiste = document.querySelector(".leiste");
let lightbox = document.querySelector(".lightbox");
let close = document.querySelector(".close");

let allSpalten = document.querySelectorAll("[class^='spalte']");
let allH4 = document.querySelectorAll("h4");
let allHeart = document.querySelectorAll(".heart");

allSpalten.forEach(addOpen);
allHeart.forEach(addColor);

function addColor(elem) {
    elem.addEventListener("click", e=>{
        e.stopPropagation();
elem.children[0].classList.toggle("colorHeart")    
});
}

function addOpen(elem){
elem.addEventListener("click", ()=>{
allSpalten.forEach(removeOpen); 
allH4.forEach(removeH4);
elem.classList.add("open");
elem.children[0].classList.add("openH4");
});
}

function removeOpen(elem) {
elem.classList.remove("open");
}

function removeH4(elem) {
    elem.classList.remove("openH4");
}

let arrayImg = Array.from(allImg);
console.log(arrayImg);

let arraySrc = [];
allImg.forEach(saveSrc);

function saveSrc(elem) {
arraySrc.push(elem.getAttribute("src"));
}
console.log(arraySrc);

allImg.forEach(addClick);

function addClick(elem){
    elem.addEventListener("click", fullscreen);
}

function fullscreen(e){
    document.body.classList.add("bodyFull");
    leiste.classList.add("leisteFull");
    lightbox.classList.add("lightboxFull");   
    let newImg = document.createElement("img");
    newImg.classList.add("imgFull");

    let clickIndex = arrayImg.indexOf("e.currentTarget");
    newImg.setAttribute("src", arraySrc[clickIndex]);
    lightbox.appendChild(newImg);

    close.addEventListener("click", ()=>{
        document.body.classList.remove("bodyFull");
        lightbox.removeChild(newImg);
        lightbox.classList.remove(".lightboxFull");
        leiste.classList.remove(".leisteFull");
    });

    vor.addEventListener("click",()=>{
       let currentIndex = rückCounter("+");
        newImg.setAttribute("src", arraySrc[currentIndex]);
    });
    zurück.addEventListener("click",()=>{
        let currentIndex = rückCounter("-");
        newImg.setAttribute("src", arraySrc[currentIndex]);
    });
}

function setCounter(){
    let counter = clickIndex;
    function count(vorzeichen) {
if(vorzeichen==="-") {
    counter--;
    if(counter<0) {
        counter = allImg.length-1;
    } 
    return counter;
}
else{
    counter++;
    if(counter >= allImg.length) {
        counter=0;
    }
    return counter;
}
    }
    return count;
}

let rückCounter = setCounter();

newImg.addEventListener("touchstart", setStart);

function setStart(eve1) {
let startX = eve1.changedTouches[0].clientX;
newImg.addEventListener("touchend", slide);
}

function slide(eve2){
let endX = eve2.changedTouches[0].clientX;
if(startX - endX <- 20) {
    let currentIndex = rückCounter("+");
newImg.setAttribute("src", arraySrc[currentIndex]);
}
else if(startX - endX > 20){
    let currentIndex = rückCounter("-");
newImg.setAttribute("src", arraySrc[currentIndex]);
}
newImg.removeEventListener("touchend", slide);
}

