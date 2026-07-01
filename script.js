const flashcards = [
    { foreign: "Hola", english: "Hello", langCode: "es-ES" },
    { foreign: "Buenos días", english: "Good morning", langCode: "es-ES" },
    { foreign: "Por favor", english: "Please", langCode: "es-ES" },
    { foreign: "Gracias", english: "Thank you", langCode: "es-ES" },
    { foreign: "Adiós", english: "Goodbye", langCode: "es-ES" }
];
let currentIndex = 0;
const foreignWordEl = document.getElementById("foreign-word");
const englishTranslationEl = document.getElementById("english-translation");
const translationBox = document.getElementById("translation-box");
const speakBtn = document.getElementById("speak-btn");
const revealBtn = document.getElementById("reveal-btn");
const nextBtn = document.getElementById("next-btn");
function loadCard() {
    const card = flashcards[currentIndex];
    foreignWordEl.innerText = card.foreign;
    englishTranslationEl.innerText = card.english;
    

    translationBox.classList.add("hidden");
    revealBtn.innerText = "👁️ Reveal Translation";
}


revealBtn.addEventListener("click", () => {
    if (translationBox.classList.contains("hidden")) {
        translationBox.classList.remove("hidden");
        revealBtn.innerText = "🙈 Hide Translation";
    } else {
        translationBox.classList.add("hidden");
        revealBtn.innerText = "👁️ Reveal Translation";
    }
});


speakBtn.addEventListener("click", () => {
    const card = flashcards[currentIndex];
    

    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(card.foreign);
        utterance.lang = card.langCode; // Tells the browser to use a Spanish accent
        window.speechSynthesis.speak(utterance);
    } else {
        alert("Text-to-speech is not supported in this browser.");
    }
});


nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % flashcards.length;
    loadCard();
});

loadCard();