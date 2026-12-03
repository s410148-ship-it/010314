const fruitButtons = document.querySelectorAll('[data-fruit]');
fruitButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const detail = document.getElementById(`${button.dataset.fruit}-detail`);
    const isOpen = detail.classList.toggle('show');
    detail.hidden = !isOpen;
    button.setAttribute('aria-expanded', String(isOpen));
    button.querySelector('[aria-hidden="true"]').textContent = isOpen ? '−' : '+';
    const fruitName = button.dataset.fruit === 'mango' ? '芒果' : '百香果';
    button.querySelector('.button-label').textContent = isOpen ? '收合小檔案' : `展開${fruitName}小檔案`;
  });
});

const mascot = document.getElementById('mascot');
const toast = document.getElementById('toast');
let greetingCount = 0;
mascot.addEventListener('click', () => {
  greetingCount += 1;
  const messages = [
    '百香果送到！願今天也有一點酸甜的好心情。',
    '接住這顆小小的果園問候，分享給家人吧！',
    '你發現彩蛋了！謝謝你來到百芒之中。'
  ];
  toast.textContent = messages[(greetingCount - 1) % messages.length];
  mascot.classList.remove('celebrate');
  void mascot.offsetWidth;
  mascot.classList.add('celebrate');
});
