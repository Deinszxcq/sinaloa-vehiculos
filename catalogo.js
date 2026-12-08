const grid = document.querySelector('#grid');
const search = document.querySelector('#search');
const mod = document.querySelector('#mod');
const sort = document.querySelector('#sort');
const count = document.querySelector('#count');
const compareNames = (a, b) => a.localeCompare(b, 'es', { numeric: true });
const normalize = (value) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
for (const name of [...new Set(vehicles.map((vehicle) => vehicle.mod))].sort(compareNames)) {
  mod.add(new Option(name, name));
}

function card(vehicle) {
  const article = document.createElement('article');
  const photo = document.createElement('div');
  photo.className = 'photo';
  photo.textContent = 'Imagen no disponible';
  if (vehicle.img) {
    const image = new Image();
    image.loading = 'lazy';
    image.alt = 'Vista del mod ' + vehicle.mod;
    image.addEventListener('error', () => { photo.textContent = 'Imagen no disponible'; }, { once: true });
    image.src = vehicle.img;
    photo.replaceChildren(image);
  }
  const details = document.createElement('div');
  details.className = 'details';
  const speed = document.createElement('div');
  speed.className = 'speed';
  speed.textContent = vehicle.speed + ' ';
  const unit = document.createElement('small');
  unit.textContent = 'km/h';
  speed.append(unit);
  const heading = document.createElement('h2');
  heading.textContent = vehicle.name;
  details.append(speed, heading);
  if (vehicle.url) {
    const link = document.createElement('a');
    link.className = 'mod';
    link.href = vehicle.url;
    link.textContent = 'Ver mod en Steam';
    details.append(link);
  }
  article.append(photo, details);
  return article;
}

function render() {
  const terms = normalize(search.value.trim()).split(/\s+/);
  const matches = vehicles.filter((vehicle) => {
    const label = normalize([vehicle.name, vehicle.id, vehicle.mod].join(' '));
    return (!mod.value || vehicle.mod === mod.value) && terms.every((term) => label.includes(term));
  });
  matches.sort((a, b) => {
    const difference = sort.value === 'fast' ? b.speed - a.speed : sort.value === 'slow' ? a.speed - b.speed : 0;
    return difference || compareNames(a.name, b.name);
  });
  count.textContent = matches.length ? matches.length + ' de ' + vehicles.length + ' vehículos' : 'No hay vehículos que coincidan con la búsqueda.';
  grid.replaceChildren(...matches.map(card));
}

search.addEventListener('input', render);
mod.addEventListener('change', render);
sort.addEventListener('change', render);
render();

