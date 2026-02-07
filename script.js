/* ============================================
   MULTILINGUAL "I LOVE YOU" ANIMATION
   iPhone "Hello" style - smooth fade in/out transitions
   ============================================ */

// Array of "I love you, Apsara" in different languages
const loveMessages = [
    "I love you, Apsara",           // English
    "Te amo, Apsara",               // Spanish
    "Je t'aime, Apsara",            // French
    "Ich liebe dich, Apsara",       // German
    "Ti amo, Apsara",               // Italian
    "Eu te amo, Apsara",            // Portuguese
    "Я люблю тебя, Апсара",         // Russian
    "我爱你, Apsara",                // Chinese (Simplified)
    "愛してる, Apsara",              // Japanese
    "사랑해, Apsara",                // Korean
    " ",                 // Arabic
    // "Σ' αγαπώ, Apsara",             // Greek
    // "Ik hou van jou, Apsara",       // Dutch
    // "Jag älskar dig, Apsara",       // Swedish
    // "Jeg elsker dig, Apsara",       // Danish
    // "Jeg elsker deg, Apsara",       // Norwegian
    // "Rakastan sinua, Apsara",       // Finnish
    // "Kocham cię, Apsara",           // Polish
    // "Miluji tě, Apsara",            // Czech
    // "Szeretlek, Apsara",            // Hungarian
    // "Te iubesc, Apsara",            // Romanian
    // "Обичам те, Apsara",            // Bulgarian
    // "Volim te, Apsara",             // Croatian/Serbian
    // "Seni seviyorum, Apsara",       // Turkish
    // "אני אוהב אותך, Apsara",        // Hebrew
    // "Mahal kita, Apsara",           // Filipino/Tagalog
    // "Saya cinta kamu, Apsara",      // Indonesian
    // "Anh yêu em, Apsara",           // Vietnamese
    // "ฉันรักคุณ, Apsara",            // Thai
    // "मैं तुमसे प्यार करता हूँ, Apsara", // Hindi
    // "আমি তোমায় ভালোবাসি, Apsara",   // Bengali
    // "நான் உன்னை காதலிக்கிறேன், Apsara", // Tamil
    // "నేను నిన్ను ప్రేమిస్తున్నాను, Apsara", // Telugu
    // "ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ, Apsara", // Kannada
    // "എനിക്ക് നിന്നെ ഇഷ്ടമാണ്, Apsara", // Malayalam
    // "میں تم سے محبت کرتا ہوں, Apsara", // Urdu
    // "Ek het jou lief, Apsara",      // Afrikaans
    // "Ndiyakuthanda, Apsara",        // Xhosa
    // "Ngiyakuthanda, Apsara",        // Zulu
    // "Nakupenda, Apsara",            // Swahili
];

// Get the transition text element
const transitionTextElement = document.getElementById('transitionText');

// Variables for smooth transitions
let currentIndex = 0;
let isTransitioning = false;

/* ============================================
   IPHONE-STYLE SMOOTH FADE TRANSITION
   Each word fades out, then the next fades in
   FASTER transitions for better readability
   ============================================ */
function changeTextSmooth() {
    if (isTransitioning) return;
    isTransitioning = true;

    // Fade out current text (300ms)
    transitionTextElement.classList.remove('fade-in');
    transitionTextElement.classList.add('fade-out');

    // After fade out completes (300ms), change text and fade in
    setTimeout(() => {
        // Move to next language
        currentIndex = (currentIndex + 1) % loveMessages.length;
        transitionTextElement.textContent = loveMessages[currentIndex];

        // Fade in new text (300ms)
        transitionTextElement.classList.remove('fade-out');
        transitionTextElement.classList.add('fade-in');

        // After fade in completes (300ms), reset transition state
        setTimeout(() => {
            isTransitioning = false;
        }, 300);
    }, 300);
}

/* ============================================
   TIMING SETUP
   Show each language for ~600ms total (300ms fade out + 300ms fade in)
   Much faster and more readable!
   This shows about 20+ languages over 13 seconds
   ============================================ */

// Start changing languages after initial fade-in (800ms)
setTimeout(() => {
    // Change language every 600ms for fast, readable transitions
    const languageInterval = setInterval(changeTextSmooth, 600);

    // Stop changing languages after 12 seconds (to fade out at 13s)
    setTimeout(() => {
        clearInterval(languageInterval);
        
        // Final fade out
        setTimeout(() => {
            transitionTextElement.classList.add('final-fade');
        }, 500);
    }, 12000);
}, 800);

/* ============================================
   ENABLE SCROLLING AFTER TRANSITION
   ============================================ */
setTimeout(() => {
    document.body.style.overflow = 'auto';
}, 13000);

/* ============================================
   ADDITIONAL FUNCTIONALITY (Optional)
   You can add more JavaScript features here:
   - Falling rose/lily petals animation
   - Click interactions
   - Music player
   - Particle effects
   ============================================ */