const screens = document.querySelectorAll(".screen");
let currentScreen = 0;

const music = document.getElementById("bgMusic");

document.addEventListener("click", function () {
    music.play();
}, { once: true });

function nextScreen() {
    screens[currentScreen].classList.add("hidden");
    currentScreen++;
    screens[currentScreen].classList.remove("hidden");

    if (currentScreen === 4) typeLetter();

    showPopup();
}

/* 9 PHOTO SLIDESHOW */
const images = [
"pic1.jpg","pic2.jpg","pic3.jpg","pic4.jpg",
"pic5.jpg","pic6.jpg","pic7.jpg","pic8.jpg","pic9.jpg"
];

let slideIndex = 0;
const slideImage = document.getElementById("slideImage");

if (slideImage) {
    setInterval(() => {
        slideIndex = (slideIndex + 1) % images.length;
        slideImage.src = images[slideIndex];
    }, 2000);
}

/* LONG HEART MESSAGE */
const letterText = `
I know I made mistakes.
I know sometimes I hurt you.
And for that, I am truly sorry.

You are the most beautiful part of my life.
You are my happiness when I am sad.
You are my peace when my world feels heavy.

I love you more than words can ever explain.
I promise to grow with you, learn with you,
and stand beside you no matter what life brings.

Please forgive me for everything.
Please stay with me forever.
Because life without you is something I cannot imagine.

You are my today.
You are my tomorrow.
You are my always. ❤️
`;

const letter = document.getElementById("letter");
let i = 0;

function typeLetter() {
    const typing = setInterval(() => {
        if (i < letterText.length) {
            letter.innerHTML += letterText.charAt(i);
            i++;
        } else {
            clearInterval(typing);
        }
    }, 40);
}

/* Cute Popup Messages */
const popupMessages = [
"You are my favorite person 💖",
"I smile because of you 😊",
"You make my world beautiful 🌸",
"I am lucky to have you ✨",
"You are my safe place ❤️",
"My heart belongs to you 💕"
];

function showPopup() {
    const popup = document.getElementById("popup");

    popup.innerHTML = "💖 " +
        popupMessages[Math.floor(Math.random() * popupMessages.length)]
        + " 💖";

    popup.style.display = "block";

    setTimeout(() => {
        popup.style.display = "none";
    }, 2500);
}

/* Proposal Buttons */
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

yesBtn.addEventListener("click", function () {
    screens[currentScreen].classList.add("hidden");
    document.getElementById("finalScreen").classList.remove("hidden");
    showPopup();
});

/* Escape No Button */
noBtn.addEventListener("mouseover", function () {
    noBtn.style.position = "absolute";
    noBtn.style.top = Math.random() * (window.innerHeight - 100) + "px";
    noBtn.style.left = Math.random() * (window.innerWidth - 100) + "px";
});