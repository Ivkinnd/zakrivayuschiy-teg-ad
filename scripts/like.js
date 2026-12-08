/* Лайк карточки. Скрипт опирается на классы like-icon, card__like-button,
   card__icon-button, is-liked и button__text — не переименовывайте их. */

const likeHearts = document.querySelectorAll('.like-icon');
const likeButtons = document.querySelectorAll('.card__like-button');
const iconButtons = document.querySelectorAll('.card__icon-button');

function setButtonText(heart, button, isLiked) {
  const label = isLiked ? 'Unlike' : 'Like';
  heart.classList.toggle('is-liked', isLiked);
  button.setAttribute('aria-pressed', String(isLiked));
  button.closest('.card__button-wrapper')
    .querySelectorAll('[aria-pressed]')
    .forEach((node) => node.setAttribute('aria-pressed', String(isLiked)));

  setTimeout(() => {
    button.querySelector('.button__text').textContent = label;
  }, 500);
}

function toggleIsLiked(heart, button) {
  const isLiked = !heart.classList.contains('is-liked');
  setButtonText(heart, button, isLiked);
}

iconButtons.forEach((iconButton, index) => {
  iconButton.onclick = () => toggleIsLiked(likeHearts[index], likeButtons[index]);
});

likeButtons.forEach((button, index) => {
  button.onclick = () => toggleIsLiked(likeHearts[index], button);
});
