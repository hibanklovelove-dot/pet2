let happiness = 80;
let energy = 80;

const cat = document.getElementById("cat");
const message = document.getElementById("message");
const mood = document.getElementById("mood");

function savePet() {
  localStorage.setItem("milkyPet", JSON.stringify({
    happiness,
    energy,
    lastTime: Date.now()
  }));
}

function loadPet() {
  const saved = localStorage.getItem("milkyPet");

  if (!saved) return;

  const data = JSON.parse(saved);
  const elapsed = Math.floor((Date.now() - data.lastTime) / 60000);

  happiness = Math.max(0, data.happiness - elapsed);
  energy = Math.max(0, data.energy - Math.floor(elapsed / 2));
}

function updatePet() {
  happiness = Math.max(0, Math.min(100, happiness));
  energy = Math.max(0, Math.min(100, energy));

  document.getElementById("happiness").textContent = happiness + "%";
  document.getElementById("energy").textContent = energy + "%";

  document.getElementById("happyBar").style.width = happiness + "%";
  document.getElementById("energyBar").style.width = energy + "%";

  if (energy <= 15) {
    mood.textContent = "SLEEPY";
    message.textContent = "มิลค์กี้เริ่มง่วงแล้ว zZ";
    cat.classList.add("sleeping");
  } else {
    cat.classList.remove("sleeping");

    if (happiness >= 70) {
      mood.textContent = "HAPPY";
    } else if (happiness >= 35) {
      mood.textContent = "LONELY";
    } else {
      mood.textContent = "SAD";
    }
  }

  savePet();
}

function react(text, action) {
  message.textContent = text;

  cat.classList.remove("petting", "playing", "eating");
  void cat.offsetWidth;

  if (action) cat.classList.add(action);

  setTimeout(() => {
    cat.classList.remove("petting", "playing", "eating");
  }, 1200);
}

function petCat() {
  happiness += 10;
  updatePet();
  react("เมี้ยว~ ชอบจังเลย ♡", "petting");
}

function playCat() {
  if (energy < 10) {
    react("ขอพักก่อนนะ ง่วงแล้ว zZ", "");
    return;
  }

  happiness += 15;
  energy -= 15;

  updatePet();
  react("เย้! สนุกที่สุดเลย!", "playing");
}

function feedCat() {
  energy += 15;
  happiness += 5;

  updatePet();
  react("ง่ำ ๆ อร่อยมาก ขอบคุณนะ!", "eating");
}

function updateClock() {
  const now = new Date();

  const clock = document.getElementById("petClock");

  if (clock) {
    clock.textContent = now.toLocaleTimeString("th-TH", {
      hour: "2-digit",
      minute: "2-digit"
    });
  }
}

loadPet();
updatePet();
updateClock();

setInterval(updateClock, 1000);

// ค่อย ๆ ลดความสุขตามเวลา
setInterval(() => {
  happiness -= 1;
  updatePet();
}, 60000);
