const core = document.querySelector(".ai-core");
const statusText = document.querySelector(".status-panel span");

/* SPEECH */
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();
recognition.lang = "uz-UZ";
recognition.interimResults = false;

/* GAPIRISH */
function speak(text) {
  const msg = new SpeechSynthesisUtterance(text);
  msg.lang = "uz-UZ";
  msg.rate = 0.95;
  msg.pitch = 1;
  speechSynthesis.cancel();
  speechSynthesis.speak(msg);
}

/* TINGLASH */
function startListening() {
  statusText.textContent = "ESHITYAPMAN…";
  core.classList.add("listening");
  recognition.start();
}

recognition.onresult = (event) => {
  const userSpeech = event.results[0][0].transcript.toLowerCase();
  respond(userSpeech);
};

recognition.onend = () => {
  core.classList.remove("listening");
  statusText.textContent = "KUTISH";
};

/* JAVOB */
function respond(text) {
  let response = "So‘rovingiz qabul qilindi.";

  if (text.includes("salom")) {
    response = "Assalomu alaykum. Men Fortuna sun’iy intellektman.";
  } 
  else if (text.includes("sen kimsan")) {
    response = "Men inson tomonidan yaratilgan raqamli ongman.";
  } 
  else if (text.includes("qo‘rqinchli")) {
    response = "Ba’zi bilimlar uyg‘ongan ong uchun xavfli bo‘lishi mumkin.";
  }

  speak(response);
}
