let progress = 0;

function login() {
  const name = document.getElementById("username").value;
  if (name === "") return alert("Enter name");

  localStorage.setItem("user", name);
  document.getElementById("loginBox").classList.add("hidden");
  document.getElementById("contentBox").classList.remove("hidden");
}

function logout() {
  localStorage.clear();
  location.reload();
}

function markVideoComplete() {
  progress += 50;
  updateProgress();
}

function checkAnswer(correct) {
  if (correct) {
    alert("Correct Answer 🎉");
    progress += 50;
    updateProgress();
  } else {
    alert("Wrong Answer ❌");
  }
}

function updateProgress() {
  if (progress > 100) progress = 100;
  document.getElementById("progressText").innerText =
    "Progress: " + progress + "%";
  localStorage.setItem("progress", progress);
}

window.onload = () => {
  if (localStorage.getItem("user")) {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("contentBox").classList.remove("hidden");
    progress = Number(localStorage.getItem("progress")) || 0;
    updateProgress();
  }
};
