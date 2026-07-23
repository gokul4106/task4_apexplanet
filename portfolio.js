const form = document.getElementById("contactForm");

if (form) {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const formSuccess = document.getElementById("formSuccess");
  const submitBtn = document.getElementById("submitBtn");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener("submit", function (e) {
    let isValid = true;

    if (nameInput.value.trim() === "") {
      showError(nameInput, "nameError", "Name is required.");
      isValid = false;
    } else {
      clearError(nameInput, "nameError");
    }

    if (emailInput.value.trim() === "") {
      showError(emailInput, "emailError", "Email is required.");
      isValid = false;
    } else if (!emailPattern.test(emailInput.value.trim())) {
      showError(emailInput, "emailError", "Please enter a valid email address.");
      isValid = false;
    } else {
      clearError(emailInput, "emailError");
    }

    if (messageInput.value.trim() === "") {
      showError(messageInput, "messageError", "Message can't be empty.");
      isValid = false;
    } else {
      clearError(messageInput, "messageError");
    }

    if (!isValid) {
      e.preventDefault();
      formSuccess.textContent = "";
      return;
    }

    formSuccess.style.color = "var(--color-primary)";
    formSuccess.textContent = "Sending...";
    submitBtn.disabled = true;
  });

  function showError(inputEl, errorId, message) {
    inputEl.classList.add("invalid");
    document.getElementById(errorId).textContent = message;
  }

  function clearError(inputEl, errorId) {
    inputEl.classList.remove("invalid");
    document.getElementById(errorId).textContent = "";
  }
}
