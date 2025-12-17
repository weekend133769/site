document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("regForm");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const usernameField = document.getElementById("username");
      const emailField = document.getElementById("email");
      const passwordField = document.getElementById("password");
      const messageBox = document.getElementById("messageArea");

      const username = usernameField.value.trim();
      const email = emailField.value.trim();
      const password = passwordField.value.trim();

      messageBox.style.color = "white";

      if (username === "") {
        messageBox.textContent = "Ошибка: Введите ваше имя (никнейм).";
        messageBox.style.color = "#ff4d4d";
      } else if (email === "") {
        messageBox.textContent = "Ошибка: Введите email.";
        messageBox.style.color = "#ff4d4d";
      } else if (password.length < 6) {
        messageBox.textContent =
          "Ошибка: Пароль слишком короткий (минимум 6 символов).";
        messageBox.style.color = "#ff4d4d";
      } else {
        messageBox.textContent =
          "Регистрация прошла успешно! Добро пожаловать, " + username;
        messageBox.style.color = "#0b8032ff";

        console.log("Данные отправлены:", username, email, password);

        form.reset();
      }
    });
  }
});
