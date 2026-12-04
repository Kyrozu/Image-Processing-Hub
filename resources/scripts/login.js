function loadPage(page) {
  fetch(page)
    .then(function (response) {
      if (!response.ok) throw new Error("Status: " + response.status);
      return response.text();
    })
    .then(function (response_text) {
      document.getElementById("content").innerHTML = response_text;
    })
    .catch(function (error) {
      document.getElementById("content").innerHTML = "<p>Page not found.</p>";
    });
}

function togglePassword(passwordId, button) {
  const password = document.getElementById(passwordId);
  if (!password) return;

  const show = password.type === "password";
  password.type = show ? "text" : "password";
  button.textContent = show ? "Hide" : "Show";
}

// TODO: validation for email and password fields

// TODO: Form submission function

document.getElementById("content").addEventListener("click", (event) => {
  const button = event.target.closest("a, button");
  if (!button) return;

  // Button listener
  if (button.id === "signUpForm") {
    event.preventDefault();
    loadPage("contents/register.html");
  } else if (button.id === "signInForm") {
    event.preventDefault();
    loadPage("contents/login.html");
  } else if (button.id === "toggle") {
    togglePassword("password", button);
  } else if (button.id === "togglePassword") {
    togglePassword("password", button);
  } else if (button.id === "toggleConfirm") {
    togglePassword("confirmPassword", button);
  }

  // TODO: Remember me checkbox listener

  // TODO: Form submission listener
});

// Load default page
loadPage("contents/login.html");
