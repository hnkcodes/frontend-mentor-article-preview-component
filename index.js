const shareButton = document.querySelector(".share-button");
const popup = document.querySelector(".popup");

shareButton.addEventListener("click", () => {
  popup.classList.toggle("active");
});
