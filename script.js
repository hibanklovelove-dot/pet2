let happiness = 80;
let energy = 80;

function updatePet() {
  document.getElementById("happiness").textContent = happiness;
  document.getElementById("energy").textContent = energy;

  document.getElementById("happyBar").style.width = happiness + "%";
  document.getElementById("energyBar").style.width = energy + "%";

  const mood = document.getElementById("mood");

  if (happiness >= 70) {
    mood.textContent = "กำลังมีความสุข ฅ^•ﻌ•^ฅ";
  } else if (happiness >= 35) {
    mood.textContent = "เริ่มเหงานิดหน่อย...";
  } else {
    mood.textContent = "กำลังงอนแล้วนะ!";
  }
}

function showMessage(message) {
  document.getElementById("message").textContent = message;
}

function petCat() {
  happiness = Math.min(100, happiness + 10);
  showMessage("เมี้ยว~ ชอบให้ลูบหัวจัง ♡");
  updatePet();
}

function playCat() {
  if (energy < 10) {
    showMessage("ขอพักก่อนนะ... ง่วงแล้ว zZ");
    return;
  }

  happiness = Math.min(100, happiness + 15);
  energy = Math.max(0, energy - 15);
  showMessage("เย้! สนุกมากเลย! 🎾");
  updatePet();
}

function feedCat() {
  energy = Math.min(100, energy + 15);
  happiness = Math.min(100, happiness + 5);
  showMessage("ง่ำ ๆ ขอบคุณสำหรับอาหารนะ!");
  updatePet();
}

updatePet();
