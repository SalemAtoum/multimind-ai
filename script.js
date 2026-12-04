/**
 * Splash-screen interactions for MultiMind AI.
 * The typing sound is optional; the intro still works if audio is blocked.
 */
const introText = "Welcome to MultiMind AI";
const textElement = document.getElementById("typewriter-text");
const startButton = document.getElementById("startBtn");
const typingSound = document.getElementById("typeSound");

let currentIndex = 0;
let started = false;

function playTypingClick() {
  if (!typingSound) return;

  const clickSound = typingSound.cloneNode();
  clickSound.volume = 0.35;
  clickSound.currentTime = 0;

  clickSound.play().catch(() => {
    // Audio is decorative; ignore browser autoplay restrictions.
  });

  window.setTimeout(() => {
    clickSound.pause();
    clickSound.remove();
  }, 150);
}

function typeIntro() {
  if (currentIndex < introText.length) {
    const character = introText[currentIndex];
    textElement.textContent += character;

    if (character !== " ") playTypingClick();

    currentIndex += 1;
    window.setTimeout(typeIntro, 90);
    return;
  }

  startButton.style.display = "flex";
  startButton.classList.add("fade-in");
}

function beginIntro() {
  if (started) return;
  started = true;
  typeIntro();
}

// Start on the first user interaction, without making the intro depend on audio.
document.addEventListener("pointerdown", beginIntro, { once: true });

startButton.addEventListener("click", () => {
  window.location.href = "main.html";
});
