const terminalText = `$ npm run birthday

Initializing...

Loading modules...

✔ health.ts
✔ discipline.ts
✔ boxing.ts
✔ typescript.ts
✔ resilience.ts
✔ humour.ts

Compiling...

████████████████████ 100%

Build completed successfully.

Launching Version 41.0.0...

Welcome to Version 41.
`;

const typing = document.getElementById("typing");
const revealBtn = document.getElementById("revealBtn");
const gift = document.getElementById("gift");
const easterEgg = document.getElementById("easterEgg");

let index = 0;

function typeWriter() {

    if(index < terminalText.length){

        typing.innerHTML =
            terminalText.substring(0,index) +
            '<span class="cursor">|</span>';

        index++;

        setTimeout(typeWriter,40);

    }else{

        typing.innerHTML = terminalText;

        revealBtn.classList.remove("hidden");

    }

}

window.onload = () => {

    typeWriter();

    console.log(`
🎉 Hey, curious developer.

I had a feeling you'd open DevTools.

Happy Birthday.

Now close this tab and go enjoy your wellness experience.

— Prisca ❤️
`);

};

// Reveal gift
revealBtn.addEventListener("click", () => {

    // Confetti 🎉
    confetti({
        particleCount: 180,
        spread: 120,
        origin: { y: 0.6 }
    });

    // Small delay before showing gift
    setTimeout(() => {

        gift.classList.remove("hidden");

        gift.scrollIntoView({
            behavior:"smooth"
        });

    },600);

});

// Hidden Easter Egg after 43 seconds
setTimeout(() => {

    easterEgg.classList.add("showEgg");

},43000);

// Optional: Konami Code Easter Egg
const secret = [
"ArrowUp",
"ArrowUp",
"ArrowDown",
"ArrowDown",
"ArrowLeft",
"ArrowRight",
"ArrowLeft",
"ArrowRight",
"b",
"a"
];

let entered = [];

document.addEventListener("keydown",(e)=>{

    entered.push(e.key);

    entered = entered.slice(-secret.length);

    if(JSON.stringify(entered)===JSON.stringify(secret)){

        confetti({
            particleCount:300,
            spread:180
        });

        alert(`🏆 ACHIEVEMENT UNLOCKED

Level 41 Boss Defeated.

Reward:
+100 Wisdom
+50 Strength
+∞ Memories

Happy Birthday!`);

    }

});