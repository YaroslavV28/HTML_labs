'use strict';

(() => {
  const root = document.documentElement;
  const level = root.dataset.level;
  const STORAGE_KEY = 'sr8-settings-' + level;
  const preference = matchMedia('(prefers-color-scheme: dark)');
  const modeControl = document.getElementById('theme-mode');
  const accentControl = document.getElementById('accent');
  const scaleLabel = document.getElementById('scale-value');
  const status = document.getElementById('storage-status');
  let mode = root.dataset.mode;
  let accent = root.dataset.accent || 'blue';
  let scale = Number(root.style.getPropertyValue('--scale')) || 1;
  function applyTheme() {
    root.dataset.mode = mode;
    root.dataset.theme = mode === 'system' ? (preference.matches ? 'dark' : 'light') : mode;
    modeControl.value = mode;
    if (level === 'advanced') {
      root.dataset.accent = accent;
      root.style.setProperty('--scale', scale);
      accentControl.value = accent;
      scaleLabel.textContent = Math.round(scale * 100) + '%';
    }
    document.getElementById('theme-status').textContent = 'Активная тема: ' + ({light:'светлая',dark:'тёмная',contrast:'высокий контраст'}[root.dataset.theme]);
    console.log('Тема:', root.dataset.theme, 'режим:', mode, 'масштаб:', scale);
  }
  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({mode, accent, scale}));
      status.textContent = 'Настройки сохранены в localStorage.';
    } catch (error) {
      status.textContent = 'Хранилище недоступно. Для сохранения откройте страницу через localhost.';
    }
  }
  modeControl.addEventListener('change', () => { mode = modeControl.value; applyTheme(); save(); });
  preference.addEventListener('change', () => { if (mode === 'system') applyTheme(); });
  if (level === 'advanced') {
    accentControl.addEventListener('change', () => { accent = accentControl.value; applyTheme(); save(); });
    function changeScale(delta) {
      scale = Math.min(1.3, Math.max(.85, Math.round((scale + delta) * 100) / 100));
      applyTheme(); save();
    }
    document.getElementById('larger').addEventListener('click', () => changeScale(.05));
    document.getElementById('smaller').addEventListener('click', () => changeScale(-.05));
    document.getElementById('reset').addEventListener('click', () => { mode = 'system'; accent = 'blue'; scale = 1; applyTheme(); save(); });
  }
  applyTheme();
  save();
})();
