const button = document.querySelector('#generate');
const promptBox = document.querySelector('#prompt');
const result = document.querySelector('#result');

button.addEventListener('click', () => {
  const idea = promptBox.value.trim();
  if (!idea) {
    result.textContent = 'Add a short description of your video idea first.';
    promptBox.focus();
    return;
  }
  const style = document.querySelector('#style').value;
  const duration = document.querySelector('#duration').value;
  const ratio = document.querySelector('#ratio').value;
  result.textContent = `Your ${style.toLowerCase()} idea is ready for the next stage: “${idea}” · ${duration} · ${ratio}. This demo does not generate a video yet.`;
});