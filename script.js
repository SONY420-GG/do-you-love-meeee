const loveBtn   = document.getElementById("loveBtn");
const videoWrap = document.getElementById("videoWrap");
const player    = document.getElementById("player");
const overlay   = document.getElementById("overlay");

// ข้อความรัก
const messages = [
  "I love you more every day.",
  "You make my world complete.",
  "You are my favorite person.",
  "My heart belongs to you.",
  "You mean everything to me.",
  "I choose you. Always."
];

// สุ่มข้อความ
function randomMsg(){
  return messages[Math.floor(Math.random() * messages.length)];
}

// เมื่อกดปุ่มข้อความ
loveBtn.addEventListener("click", () => {

  overlay.textContent = randomMsg();  // ข้อความรัก

  videoWrap.classList.remove("hidden");  // โชว์วิดีโอ

  setTimeout(() => {
    player.play();   // เล่นอัตโนมัติ
  }, 500);

  loveBtn.disabled = true;
  loveBtn.textContent="❤";
});
