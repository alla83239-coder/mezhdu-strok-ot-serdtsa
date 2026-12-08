document.querySelectorAll('[data-edition]').forEach(button => {
  button.addEventListener('click', async () => {
    const status = document.getElementById('status');
    document.querySelectorAll('[data-edition]').forEach(item => item.disabled = true);
    status.textContent = 'Открываем дневник…';
    try {
      await window.diaryDesktop.openDiary(button.dataset.edition);
    } catch (error) {
      status.textContent = 'Не удалось открыть дневник. Проверь подключение к интернету и попробуй ещё раз.';
      document.querySelectorAll('[data-edition]').forEach(item => item.disabled = false);
    }
  });
});
window.diaryDesktop.getVersion().then(version => {
  document.getElementById('version').textContent = 'Версия ' + version;
});
