let happiness = 80;
let energy = 80;

const cat = document.getElementById("cat");
const message = document.getElementById("message");
const mood = document.getElementById("mood");

function updatePet() {
  happiness = Math.max(0, Math.min(100, happiness));
  energy = Math.max(0, Math.min(100, energy));

  document.getElementById("happiness").textContent = happiness + "%";
  document.getElementById("energy").textContent = energy + "%";

  document.getElementById("happyBar").style.width = happiness + "%";
  document.getElementById("energyBar").style.width = energy + "%";

  if (happiness >= 70) {
    mood.textContent = "HAPPY";
  } else if (happiness >= 35) {
    mood.textContent = "LONELY";
  } else {
    mood.textContent = "SAD";
  }
}

function react(text, action) {
  message.textContent = text;

  cat.classList.remove("petting", "playing", "eating");
  void cat.offsetWidth;
  cat.classList.add(action);

  setTimeout(() => {
    cat.classList.remove(action);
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

updatePet();
