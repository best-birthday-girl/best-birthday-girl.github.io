(function () {
  const blessingInput = document.getElementById('blessingInput');
  const btnSubmit = document.getElementById('btnSubmit');
  const blessingDisplay = document.getElementById('blessingDisplay');
  const blessingContent = document.getElementById('blessingContent');
  const floatingHearts = document.getElementById('floatingHearts');

  function createHearts() {
    const hearts = ['❤', '💕', '🌸', '✨', '🎂'];
    for (let i = 0; i < 12; i++) {
      const el = document.createElement('span');
      el.className = 'floating-heart';
      el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      el.style.left = Math.random() * 100 + '%';
      el.style.animationDelay = Math.random() * 2 + 's';
      el.style.animationDuration = 4 + Math.random() * 3 + 's';
      floatingHearts.appendChild(el);
      setTimeout(function () {
        el.remove();
      }, 8000);
    }
  }

  function showBlessing() {
    const text = blessingInput.value.trim();
    if (!text) {
      blessingInput.focus();
      blessingInput.placeholder = '先写几句祝福再送出吧～';
      return;
    }
    blessingContent.textContent = text;
    blessingDisplay.classList.add('show');
    blessingDisplay.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    createHearts();
  }

  btnSubmit.addEventListener('click', showBlessing);

  blessingInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      showBlessing();
    }
  });
})();
