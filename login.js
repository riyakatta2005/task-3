function login() {
  const user = document.getElementById("username").value;
  if (!user) return alert("Enter your name");

  localStorage.setItem("user", user);
  window.location.href = "quiz.html";
}
