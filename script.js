const form = document.getElementById("contactForm");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    // Name Validation
    if (name === "") {
        alert("Please enter your full name.");
        return;
    }

    // Email Validation
    if (email === "") {
        alert("Please enter your email address.");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Phone Validation

    if (phone === "") {
        alert("Please enter your phone number.");
        return;
    }

    // Only digits allowed
    if (!/^\d+$/.test(phone)) {
        alert("Phone number should contain only digits.");
        return;
    }

    // Less than 10 digits
    if (phone.length < 10) {
        alert("Phone number must contain exactly 10 digits.");
        return;
    }

    // More than 10 digits
    if (phone.length > 10) {
        alert("Phone number cannot contain more than 10 digits.");
        return;
    }

    // Message Validation

    if (message === "") {
        alert("Please enter your message.");
        return;
    }

    alert("Your enquiry has been submitted successfully!");

    form.reset();

});


window.addEventListener("scroll",()=>{

const navbar=document.querySelector(".custom-navbar");

navbar.classList.toggle("scrolled",window.scrollY>50);

});





/*========================================
WHY CHOOSE US ANIMATION
========================================*/

// Animate Cards on Scroll

const whyCards = document.querySelectorAll(".why-card");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry, index) => {

        if (entry.isIntersecting) {

            setTimeout(() => {

                entry.target.classList.add("show-card");

            }, index * 180);

        }

    });

}, {

    threshold: 0.3

});

whyCards.forEach(card => {

    observer.observe(card);

});


/*========================================
COUNT UP ANIMATION
========================================*/

const stats = document.querySelectorAll(".mini-stat h4");

const speed = 40;

stats.forEach(counter => {

    const target = parseInt(counter.innerText);

    let count = 0;

    const updateCounter = () => {

        if (count < target) {

            count += Math.ceil(target / 80);

            counter.innerText = count + "+";

            setTimeout(updateCounter, speed);

        } else {

            counter.innerText = target + "+";

        }

    };

    updateCounter();

});


/*========================================
FLOATING BACKGROUND
========================================*/

document.addEventListener("mousemove", function(e){

    const circle = document.querySelector(".circle");

    const square = document.querySelector(".square");

    circle.style.transform =
    `translate(${e.clientX/80}px,${e.clientY/80}px)`;

    square.style.transform =
    `translate(${-e.clientX/120}px,${-e.clientY/120}px) rotate(45deg)`;

});



const cards=document.querySelectorAll(".premium-course");

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateY=((x/rect.width)-0.5)*18;

const rotateX=((y/rect.height)-0.5)*-18;

card.style.transform=

`perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-10px)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform=

"perspective(1000px) rotateX(0) rotateY(0)";

});

});




const topBtn=document.getElementById("topBtn");

window.onscroll=function(){

if(document.documentElement.scrollTop>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

}

topBtn.onclick=function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

}