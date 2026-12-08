const byId = id => document.getElementById(id);
const rooms = ['All works', 'Beyond the Gate', 'The Siblings', 'The Drowned Stack', 'Field Studies', 'The Dream Archive'];
const viewer = byId('viewer');
const featured = works.find(work => work.title === 'Moonlit Seaside House Beyond the Gate') ?? works[0];
const imagePath = (work, size) => `art/${work.id}-${size}.webp`;
const normalise = text => text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
let room = rooms[0];
let matches = [];
let sequence = [];
let index = 0;
let shown = 0;
let opener;
const roomButtons = rooms.map(name => {
  const button = document.createElement('button');
  button.textContent = name;
  button.addEventListener('click', () => { room = name; reset(); });
  byId('rooms').append(button);
  return button;
});
function reset() {
  const terms = normalise(byId('search').value).trim().split(/\s+/);
  matches = works.filter(work => (room === rooms[0] || work.room === room) &&
    terms.every(term => normalise(`${work.title} ${work.room}`).includes(term)));
  roomButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(rooms[i] === room)));
  byId('count').textContent = matches.length ? `${matches.length} ${matches.length === 1 ? 'artwork' : 'artworks'}` : 'No artworks match your search.';
  byId('grid').replaceChildren();
  shown = 0;
  appendWorks();
}
function artworkButton(work, sequenceForWork) {
  const button = document.createElement('button');
  button.className = 'work';
  const mat = document.createElement('span');
  mat.className = 'mat';
  const img = new Image(work.width, work.height);
  img.alt = '';
  img.loading = 'lazy';
  img.src = imagePath(work, 'small');
  mat.append(img);
  const title = document.createElement('strong');
  title.textContent = work.title;
  const label = document.createElement('small');
  label.textContent = work.room;
  button.append(mat, title, label);
  button.addEventListener('click', () => openWork(work, sequenceForWork(), button));
  return button;
}
function appendWorks() {
  const batch = matches.slice(shown, shown + 24);
  byId('grid').append(...batch.map(work => artworkButton(work, () => matches)));
  shown += batch.length;
  byId('more').hidden = shown >= matches.length;
}
function openWork(work, list, button) {
  opener = button;
  sequence = list;
  index = list.indexOf(work);
  showWork();
  viewer.showModal();
}
function showWork() {
  const work = sequence[index];
  byId('work-room').textContent = work.room;
  byId('work-title').textContent = work.title;
  byId('full-art').src = imagePath(work, 'large');
  byId('full-art').alt = work.title;
  byId('position').textContent = `${index + 1} of ${sequence.length}`;
  byId('prev').disabled = index === 0;
  byId('next').disabled = index === sequence.length - 1;
}
function step(direction) {
  const target = index + direction;
  if (target < 0 || target >= sequence.length) return;
  index = target;
  showWork();
  if (document.activeElement.disabled) byId('close').focus();
}
byId('prev').addEventListener('click', () => step(-1));
byId('next').addEventListener('click', () => step(1));
byId('close').addEventListener('click', () => viewer.close());
viewer.addEventListener('close', () => opener?.focus());
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    step(event.key === 'ArrowLeft' ? -1 : 1);
  }
});
viewer.addEventListener('click', event => { if (event.target === viewer) {
  const rect = viewer.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
}});
byId('search').addEventListener('input', reset);
byId('more').addEventListener('click', () => {
  const firstNew = shown;
  appendWorks();
  byId('grid').children[firstNew]?.focus();
});
byId('hero-art').src = imagePath(featured, 'large');
byId('hero-title').textContent = featured.title;
byId('feature').setAttribute('aria-label', `View ${featured.title}`);
byId('feature').addEventListener('click', () => openWork(featured, works, byId('feature')));
reset();

const editionIds = ['w018', 'w011', 'w020', 'w041', 'w059', 'w081', 'w107'];
const edition = editionIds.map(id => works.find(work => work.id === id));
byId('edition-grid').append(...edition.map(work => artworkButton(work, () => edition)));
