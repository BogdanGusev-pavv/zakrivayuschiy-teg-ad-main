const likeHeartArray = document.querySelectorAll('.like-icon');
const likeButtonArray = document.querySelectorAll('.card__like-button');
const iconButtonArray = document.querySelectorAll('.card__icon-button');

iconButtonArray.forEach((iconButton, index) => {
  iconButton.addEventListener('click', () => {
    toggleIsLiked(likeHeartArray[index], likeButtonArray[index], iconButton);
  });
});

likeButtonArray.forEach((button, index) => {
  button.addEventListener('click', () => {
    toggleIsLiked(likeHeartArray[index], button, iconButtonArray[index]);
  });
});

function toggleIsLiked(heart, button, iconButton) {
  const isLiked = heart.classList.toggle('is-liked');
  iconButton.setAttribute('aria-pressed', String(isLiked));
  iconButton.setAttribute(
    'aria-label',
    isLiked ? 'Убрать лайк' : 'Поставить лайк'
  );
  setButtonText(button, isLiked);
}

function setButtonText(button, isLiked) {
  window.setTimeout(() => {
    const text = button.querySelector('.button__text');
    if (text) {
      text.textContent = isLiked ? 'Unlike' : 'Like';
    }
  }, 500);
}
