const pages = document.querySelectorAll(".page");
const nextBtns = document.querySelectorAll(".next");
const backBtns = document.querySelectorAll(".back");

let currentPage = 0;

// ပထမ Page ပြ
showPage(currentPage);

function showPage(index) {
    pages.forEach(page => page.classList.remove("active"));
    pages[index].classList.add("active");
}

// Next Button
nextBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        if (currentPage < pages.length - 1) {
            currentPage++;
            showPage(currentPage);
        }
    });
});

// Back Button
backBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        if (currentPage > 0) {
            currentPage--;
            showPage(currentPage);
        }
    });
});

// Love Button
const loveBtn = document.getElementById("loveBtn");
const finalMessage = document.getElementById("finalMessage");
const hearts = document.getElementById("hearts");

loveBtn.addEventListener("click", () => {

    finalMessage.style.display = "block";
    loveBtn.style.display = "none";

    createHearts();

});

function createHearts(){

    setInterval(()=>{

        const heart=document.createElement("div");

        heart.className="heart";

        heart.innerHTML=["❤️","💖","💕","💗","💘"][Math.floor(Math.random()*5)];

        heart.style.left=Math.random()*100+"%";

        heart.style.fontSize=(20+Math.random()*25)+"px";

        heart.style.animationDuration=(3+Math.random()*3)+"s";

        hearts.appendChild(heart);

        setTimeout(()=>{
            heart.remove();
        },6000);

    },250);

}
const welcomeHearts = document.querySelector(".hearts");

function floatingHearts(){

const heart=document.createElement("div");

heart.className="floating-heart";

heart.innerHTML=["🤍","❤️","💕","💖","💗"][Math.floor(Math.random()*5)];

heart.style.left=Math.random()*100+"%";

heart.style.fontSize=(18+Math.random()*30)+"px";

heart.style.animationDuration=(4+Math.random()*4)+"s";

welcomeHearts.appendChild(heart);

setTimeout(()=>{
heart.remove();
},8000);

}

setInterval(floatingHearts,300);