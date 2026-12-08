/* Переключение тем. Скрипт опирается на классы theme-menu__button, theme-dark,
   theme-light и атрибуты disabled и data-theme — не меняйте их в HTML. */

(function initTheme() {
  const theme = localStorage.getItem('theme');
  if (theme === 'dark' || theme === 'light') {
    document.documentElement.classList.add(`theme-${theme}`);
  }
})();

function changeTheme(theme) {
  const root = document.documentElement;
  root.classList.remove('theme-light', 'theme-dark');

  if (theme === 'dark' || theme === 'light') {
    root.classList.add(`theme-${theme}`);
    localStorage.setItem('theme', theme);
  } else {
    localStorage.removeItem('theme');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const themeButtons = document.querySelectorAll('.theme-menu__button');

  function setDisabled(theme) {
    themeButtons.forEach((item) => {
      if (item.getAttribute('data-theme') === theme) {
        item.setAttribute('disabled', '');
      } else {
        item.removeAttribute('disabled');
      }
      item.setAttribute('aria-pressed', String(item.getAttribute('data-theme') === theme));
    });
  }

  if (root.classList.contains('theme-light')) {
    setDisabled('light');
  } else if (root.classList.contains('theme-dark')) {
    setDisabled('dark');
  } else {
    setDisabled('auto');
  }

  themeButtons.forEach((button) => {
    button.onclick = () => {
      const theme = button.getAttribute('data-theme');
      changeTheme(theme);
      setDisabled(theme);
    };
  });
});
