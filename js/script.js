/*======================================
        LIVE DATE & TIME
======================================*/

function updateDateTime(){

    const now = new Date();

    const dateOptions = {

        weekday:"long",
        day:"numeric",
        month:"long",
        year:"numeric"

    };

    const date = document.getElementById("date");
    const time = document.getElementById("time");

    if(date){

        date.textContent = now.toLocaleDateString("en-IN",dateOptions);

    }

    if(time){

        time.textContent = now.toLocaleTimeString("en-IN");

    }

}

updateDateTime();

setInterval(updateDateTime,1000);

/*======================================
        DARK / LIGHT MODE
======================================*/

const themeBtn = document.getElementById("themeToggle");

if(localStorage.getItem("theme")==="light"){

    document.body.classList.add("light");

    themeBtn.innerHTML='<i class="fa-solid fa-sun"></i>';

}

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){

        localStorage.setItem("theme","light");

        themeBtn.innerHTML='<i class="fa-solid fa-sun"></i>';

    }

    else{

        localStorage.setItem("theme","dark");

        themeBtn.innerHTML='<i class="fa-solid fa-moon"></i>';

    }

});

/*======================================
        WELCOME ANIMATION
======================================*/

window.addEventListener("load",()=>{

    document.body.style.opacity="0";

    setTimeout(()=>{

        document.body.style.transition="opacity .8s";

        document.body.style.opacity="1";

    },100);

});

/*======================================
        QR CODE
======================================*/

if(document.getElementById("qrcode")){

    new QRCode(document.getElementById("qrcode"),{

        text:"https://www.linkedin.com/in/jiyapatelcode",

        width:140,

        height:140

    });

}

/*======================================
        BARCODE
======================================*/

if(document.getElementById("barcode")){

    JsBarcode("#barcode","SOUCSE2026001",{

        format:"CODE128",

        lineColor:"#3b82f6",

        width:150,

        height:150,

        displayValue:true

    });

}

/*======================================
        COUNTER ANIMATION
======================================*/

const cards = document.querySelectorAll(".card h2");

cards.forEach(card => {

    const target = card.innerText.replace("%", "");
    const isPercent = card.innerText.includes("%");
    const isDecimal = card.innerText.includes(".");

    let count = 0;
    const end = parseFloat(target);

    const updateCounter = () => {

        count += end / 60;

        if (count < end) {

            if (isDecimal) {
                card.innerText = count.toFixed(1);
            } else if (isPercent) {
                card.innerText = Math.floor(count) + "%";
            } else {
                card.innerText = Math.floor(count).toString().padStart(2, "0");
            }

            requestAnimationFrame(updateCounter);

        } else {

            if (isDecimal) {
                card.innerText = end.toFixed(1);
            } else if (isPercent) {
                card.innerText = end + "%";
            } else {
                card.innerText = target.padStart(2, "0");
            }

        }

    };

    updateCounter();

});


/*======================================
        SCROLL REVEAL
======================================*/

const revealElements = document.querySelectorAll(
    ".card, .profile-card, .table-container, .progress-card, .skills, .student-id, .project-card, .social-card"
);

const revealOnScroll = () => {

    revealElements.forEach(el => {

        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;

        if (revealTop < windowHeight - 100) {

            el.style.opacity = "1";
            el.style.transform = "translateY(0)";

        }

    });

};

revealElements.forEach(el => {

    el.style.opacity = "0";
    el.style.transform = "translateY(60px)";
    el.style.transition = ".7s";

});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


/*======================================
        PRINT STUDENT ID
======================================*/

const printBtn = document.getElementById("printID");

if (printBtn) {

    printBtn.addEventListener("click", () => {

        window.print();

    });

}


/*======================================
        SMOOTH BUTTON EFFECT
======================================*/

document.querySelectorAll("button").forEach(button => {

    button.addEventListener("click", function(e){

        const ripple = document.createElement("span");

        ripple.classList.add("ripple");

        const x = e.clientX - this.offsetLeft;
        const y = e.clientY - this.offsetTop;

        ripple.style.left = x + "px";
        ripple.style.top = y + "px";

        this.appendChild(ripple);

        setTimeout(()=>{

            ripple.remove();

        },600);

    });

});


/*======================================
        HERO BUTTONS
======================================*/

document.querySelectorAll(".primary-btn,.secondary-btn").forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform="translateY(-6px) scale(1.02)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform="translateY(0) scale(1)";

    });

});

/*======================================
        LOADING ANIMATION
======================================*/

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});

/*======================================
        ACTIVE NAV EFFECT
======================================*/

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {

        navbar.style.boxShadow = "0 15px 35px rgba(0,0,0,.35)";

    } else {

        navbar.style.boxShadow = "none";

    }

});

/*======================================
        CONSOLE MESSAGE
======================================*/

console.log("%c🚀 StudentSphere v1 Loaded Successfully!",
"color:#3b82f6;font-size:18px;font-weight:bold;");

console.log("%cDeveloped by Jiya Patel",
"color:#8b5cf6;font-size:15px;");


