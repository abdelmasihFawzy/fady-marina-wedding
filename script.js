const openButton = document.getElementById("openEnvelope");
const envelopeScreen = document.getElementById("envelopeScreen");
const invitation = document.getElementById("invitation");
const music = document.getElementById("weddingMusic");
const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");
const musicText = document.getElementById("musicText");

// تاريخ الفرح: 28 يناير 2027 الساعة 6 مساءً بتوقيت مصر.
const weddingDate = new Date("2027-01-28T18:00:00+02:00").getTime();

openButton.addEventListener("click", async () => {
  if (openButton.classList.contains("opened")) return;
  openButton.classList.add("opened");

  // نحاول بدء الموسيقى بعد ضغطة المستخدم. ضع ملفاً باسم music.mp3 بجوار index.html.
  try {
    await music.play();
    setMusicState(true);
  } catch (error) {
    setMusicState(false);
  }

  setTimeout(() => {
    envelopeScreen.classList.add("leaving");
    setTimeout(() => {
      envelopeScreen.classList.add("hidden");
      invitation.classList.remove("hidden");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 700);
  }, 950);
});

function setMusicState(isPlaying) {
  musicIcon.textContent = isPlaying ? "Ⅱ" : "♫";
  musicText.textContent = isPlaying ? "إيقاف الموسيقى" : "تشغيل الموسيقى";
}

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      setMusicState(true);
    } catch (error) {
      setMusicState(false);
      alert("أضف ملف الموسيقى باسم music.mp3 داخل مجلد الموقع.");
    }
  } else {
    music.pause();
    setMusicState(false);
  }
});

function updateCountdown() {
  const distance = weddingDate - Date.now();
  if (distance <= 0) {
    document.getElementById("countdown").innerHTML = "<p>النهارده يوم فرحتنا! ❤️</p>";
    return;
  }
  const values = [
    Math.floor(distance / 86400000),
    Math.floor((distance / 3600000) % 24),
    Math.floor((distance / 60000) % 60),
    Math.floor((distance / 1000) % 60)
  ];
  ["days", "hours", "minutes", "seconds"].forEach((id, i) => {
    document.getElementById(id).textContent = String(values[i]).padStart(2, "0");
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);
