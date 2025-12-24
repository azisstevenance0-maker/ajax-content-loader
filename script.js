document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll(".menu");
  const content = document.getElementById("content");

  buttons.forEach((button) => {
    button.addEventListener("click", function () {
      const page = this.dataset.page;

      const xhr = new XMLHttpRequest();
      xhr.open("GET", "pages/" + page + ".html", true);

      xhr.onload = function () {
        if (xhr.status === 200) {
          content.innerHTML = xhr.responseText;
        }
      };

      xhr.send();
    });
  });
});
