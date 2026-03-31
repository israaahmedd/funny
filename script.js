// Make the "Myself" button run away on hover
const myselfBtn = document.getElementById('myselfBtn');

myselfBtn.addEventListener('mouseenter', moveAwayFromCursor);
myselfBtn.addEventListener('touchstart', moveAwayFromCursor);

function moveAwayFromCursor() {
  const card = document.querySelector('.card');
  const cardRect = card.getBoundingClientRect();
  const btnRect = myselfBtn.getBoundingClientRect();

  // Pick a random new position within the card bounds
  const maxX = cardRect.width - btnRect.width - 20;
  const maxY = cardRect.height - btnRect.height - 20;

  const newX = Math.floor(Math.random() * maxX) + 10;
  const newY = Math.floor(Math.random() * maxY) + 10;

  myselfBtn.style.position = 'absolute';
  myselfBtn.style.left = newX + 'px';
  myselfBtn.style.top = newY + 'px';
}

function answer(choice) {
  document.getElementById('mainScreen').classList.add('hide');
  document.getElementById('resultScreen').classList.add('show');
  document.getElementById('chosenBadge').textContent = 'You chose: ' + choice;
  launchConfetti();
}

function reset() {
  // Reset myself button position
  myselfBtn.style.position = '';
  myselfBtn.style.left = '';
  myselfBtn.style.top = '';

  document.getElementById('mainScreen').classList.remove('hide');
  document.getElementById('resultScreen').classList.remove('show');
  document.getElementById('confettiWrap').innerHTML = '';
}

function launchConfetti() {
  const wrap = document.getElementById('confettiWrap');
  const colors = ['#ff6b35', '#ffcd3c', '#2ec4b6', '#ff9f1c', '#e71d36', '#ffffff'];
  for (let i = 0; i < 80; i++) {
    const c = document.createElement('div');
    c.className = 'confetti-piece';
    c.style.left = Math.random() * 100 + 'vw';
    c.style.background = colors[Math.floor(Math.random() * colors.length)];
    c.style.animationDuration = (2 + Math.random() * 3) + 's';
    c.style.animationDelay = (Math.random() * 2) + 's';
    c.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    wrap.appendChild(c);
  }
}
