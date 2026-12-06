// WEB Homework 3 — Shahar Matalon
// All event handling, logic and DOM creation live in this external file.
const animals = [
  { id: 'lion', name: 'Lion', description: 'The king of the jungle', key: '1', tint: '#F6E5BC' },
  { id: 'elephant', name: 'Elephant', description: 'The gentle giant', key: '2', tint: '#DFE5E3' },
  { id: 'monkey', name: 'Monkey', description: 'The cheeky climber', key: '3', tint: '#F5DDC5' },
  { id: 'toucan', name: 'Toucan', description: 'The colorful explorer', key: '4', tint: '#D5E9D8' },
  { id: 'frog', name: 'Frog', description: 'The little jumper', key: '5', tint: '#E1EECD' },
  { id: 'tiger', name: 'Tiger', description: 'The striped hunter', key: '6', tint: '#F8E1C1' },
  { id: 'snake', name: 'Snake', description: 'A real rattlesnake warning', key: '7', tint: '#E1E9D5' },
  { id: 'owl', name: 'Owl', description: 'The midnight watcher', key: '8', tint: '#EDE1D2' }
];
// Animal recordings from Wikimedia Commons (see AUDIO_SOURCES.md).
// Remote audio is used instead of the earlier computer-generated effects.
// A network connection is required until the recordings are downloaded locally.
const realSoundFiles = {
  lion: 'Lion_raring-sound1TamilNadu178.ogg',
  elephant: 'Elephant_voice_-_trumpeting.ogg',
  monkey: 'Pant-hoot_call_made_by_a_male_chimpanzee.ogg',
  toucan: 'Keel-billed_toucan.ogg',
  frog: 'Single_Frog_Croak.oga',
  tiger: 'Tiger_sound_effect.wav',
  snake: 'Rattlesnake.ogg',
  owl: 'Strix_aluco_male.oga'
};
// The snake sound is a real rattlesnake warning recording on Wikimedia Commons.
const realSoundURL = (filename) =>
  `https://commons.wikimedia.org/wiki/Special:Redirect/file/${encodeURIComponent(filename)}`;

const grid = document.getElementById('animalGrid');
const ambience = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
const musicLabel = document.getElementById('musicLabel');
const musicIcon = document.getElementById('musicIcon');
const stopButton = document.getElementById('stopButton');
const status = document.getElementById('soundStatus');
const soundPlayers = new Map();
let activeCard = null;
let toastTimer;

// A reusable template, instead of writing eight repetitive cards in HTML.
function renderAnimals() {
  animals.forEach((animal, index) => {
    const card = document.createElement('button');
    card.className = 'animal-card';
    card.type = 'button';
    card.dataset.animal = animal.id;
    card.setAttribute('aria-label', `Play ${animal.name} sound, keyboard ${animal.key}`);
    card.style.setProperty('--tint', animal.tint);
    card.innerHTML = `
      <div class="card-art"><img src="${animal.id}.svg" alt="${animal.name} illustration" loading="lazy"></div>
      <div class="card-body">
        <div class="card-upper"><span class="card-number">CREATURE / ${String(index + 1).padStart(2, '0')}</span><span class="shortcut">${animal.key}</span></div>
        <h3 class="animal-name">${animal.name}</h3>
        <p class="animal-subtitle">${animal.description}</p>
        <div class="listen-row"><span>CLICK TO LISTEN</span><span class="listen-icon" aria-hidden="true">◖))</span></div>
      </div>`;
    grid.appendChild(card);
    const player = new Audio(realSoundURL(realSoundFiles[animal.id]));
    player.preload = 'none';
    player.volume = 0.82; // Keep animal calls clear and comfortable.
    player.addEventListener('ended', () => {
      card.classList.remove('is-playing');
      if (activeCard === card) activeCard = null;
    });
    soundPlayers.set(animal.id, player);
  });
}
function showMessage(message) {
  status.textContent = message;
  status.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => status.classList.remove('visible'), 1800);
}
function stopAnimalSounds() {
  soundPlayers.forEach((sound) => {
    sound.pause();
    sound.currentTime = 0;
  });
  document.querySelectorAll('.animal-card.is-playing').forEach((card) => card.classList.remove('is-playing'));
  activeCard = null;
}
function playAnimal(id) {
  const animal = animals.find((item) => item.id === id);
  if (!animal) return;
  stopAnimalSounds();
  const audio = soundPlayers.get(id);
  const card = grid.querySelector(`[data-animal="${id}"]`);
  activeCard = card;
  card.classList.add('is-playing');
  audio.currentTime = 0;
  audio.play().catch(() => {
    card.classList.remove('is-playing');
    showMessage('Could not load recording. Check internet connection.');
  });
  showMessage(`Now listening: ${animal.name}`);
}
function updateMusicButton() {
  const playing = !ambience.paused;
  musicToggle.setAttribute('aria-pressed', String(playing));
  musicToggle.setAttribute('aria-label', playing ? 'Pause background music' : 'Play background music');
  musicLabel.textContent = playing ? 'Music on' : 'Music off';
  musicIcon.textContent = playing ? '♫' : '♪';
}
function toggleMusic() {
  if (ambience.paused) {
    ambience.volume = 0.14;
    ambience.play().then(() => showMessage('Jungle ambience is on')).catch(() => showMessage('Tap Music to enable audio'));
  } else {
    ambience.pause();
    showMessage('Jungle ambience is off');
  }
  updateMusicButton();
}
renderAnimals();

// Event delegation: a single listener handles all eight animal cards.
grid.addEventListener('click', (event) => {
  const card = event.target.closest('.animal-card');
  if (card) playAnimal(card.dataset.animal);
});
document.addEventListener('keydown', (event) => {
  if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
  const animal = animals.find((item) => item.key === event.key);
  if (animal) playAnimal(animal.id);
  if (event.key === 'Escape') {
    stopAnimalSounds();
    showMessage('Animal sounds stopped');
  }
});
musicToggle.addEventListener('click', toggleMusic);
ambience.addEventListener('play', updateMusicButton);
ambience.addEventListener('pause', updateMusicButton);
stopButton.addEventListener('click', () => {
  stopAnimalSounds();
  ambience.pause();
  showMessage('All sounds stopped');
});

// EXTRA JAVASCRIPT FEATURE NOT COVERED IN CLASS: IntersectionObserver
// This browser API watches when elements enter the viewport. Here it adds
// a subtle reveal animation when each animal card becomes visible.
// A fallback makes all cards visible in older browsers.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.animal-card').forEach((card) => {
    card.classList.add('will-reveal');
    observer.observe(card);
  });
} else {
  document.querySelectorAll('.animal-card').forEach((card) => card.classList.add('revealed'));
}

// Browser autoplay policies can block sound until the user interacts with the page.
// Try playing the ambience on load, then allow an explicit button click if blocked.
window.addEventListener('load', () => {
  ambience.volume = 0.14;
  ambience.play().catch(() => {
    // Normal browser behavior: waiting for the user's first interaction.
    updateMusicButton();
  });
});
