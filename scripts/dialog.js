const saveMemoryButton = document.querySelector('#save-memory');
const memoryDialog = document.querySelector('#memory-dialog');

if (saveMemoryButton && memoryDialog) {
  saveMemoryButton.addEventListener('click', () => {
    if (typeof memoryDialog.showModal === 'function') {
      memoryDialog.showModal();
    } else {
      memoryDialog.setAttribute('open', '');
    }
  });
}
