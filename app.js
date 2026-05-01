//Traffic Signal checker
function signalChecker() {
  let signal = document.getElementById("signalInput").value.toLowerCase().trim();
  let message = document.getElementById("message");

  let redLight    = document.getElementById("redLight");
  let yellowLight = document.getElementById("yellowLight");
  let greenLight  = document.getElementById("greenLight");

  message.classList.remove("fade-out");
  message.style.opacity = 1;

  redLight.classList.remove("active");
  yellowLight.classList.remove("active");
  greenLight.classList.remove("active");

  if (signal === "red") {
    message.innerHTML = "🔴 Must Stop!";
    redLight.classList.add("active");

  } else if (signal === "yellow") {
    message.innerHTML = "🟡 Please Wait...";
    yellowLight.classList.add("active");

  } else if (signal === "green") {
    message.innerHTML = "🟢 Go Ahead!";
    greenLight.classList.add("active");

  } else if (signal === "") {
    message.innerHTML = "⚠️ Please enter a signal color!";

  } else {
    message.innerHTML = "❌ Invalid! Enter red, yellow, or green.";
  }

  setTimeout(() => {
    message.classList.add("fade-out");
    setTimeout(() => {
      message.innerHTML = "";
      message.classList.remove("fade-out");
    }, 300);
  }, 800);
}

document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("signalInput").addEventListener("keydown", function (e) {
    if (e.key === "Enter") signalChecker();
  });
});