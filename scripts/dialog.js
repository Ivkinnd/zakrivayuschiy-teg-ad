/* Модальное окно «Сохранить на память». */

const dialog = document.getElementById('save-dialog');

document.querySelectorAll('[data-dialog-open]').forEach((button) => {
  button.addEventListener('click', () => {
    const target = document.getElementById(button.dataset.dialogOpen);
    if (target && typeof target.showModal === 'function') {
      target.showModal();
    }
  });
});

if (dialog) {
  dialog.querySelector('[data-dialog-close]').addEventListener('click', () => dialog.close());

  // Закрытие по клику на затемнённый фон.
  dialog.addEventListener('click', (event) => {
    const rect = dialog.getBoundingClientRect();
    const isOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (isOutside) {
      dialog.close();
    }
  });
}
