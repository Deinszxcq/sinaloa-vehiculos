const grid = document.querySelector('#grid');
const search = document.querySelector('#search');
const mod = document.querySelector('#mod');
const sort = document.querySelector('#sort');
const count = document.querySelector('#count');
const compareNames = (a, b) => a.localeCompare(b, 'es', { numeric: true });
const normalize = (value) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
const garageList = document.querySelector('#garage-list');
const garageEmpty = document.querySelector('#garage-empty');
const garageStatus = document.querySelector('#garage-status');
const garageKey = 'sinaloa:garage:v1';
const bySpeed = (a, b) => b.speed - a.speed || compareNames(a.name, b.name);

function readGarage() {
  try {
    const stored = JSON.parse(localStorage.getItem(garageKey));
    return new Set(Array.isArray(stored) ? stored : []);
  } catch {
    return new Set();
  }
}

let garage = readGarage();

function setGarageVehicle(vehicle, add) {
  const updated = new Set(garage);
  if (add) updated.add(vehicle.id);
  else updated.delete(vehicle.id);
  try {
    localStorage.setItem(garageKey, JSON.stringify([...updated]));
  } catch {
    garageStatus.textContent = 'El navegador no permitió guardar el cambio.';
    return false;
  }
  garage = updated;
  garageStatus.textContent = add ? 'Carro añadido al garaje.' : 'Carro retirado del garaje.';
  renderGarage();
  return true;
}

function updateGarageButton(button, vehicle) {
  const saved = garage.has(vehicle.id);
  button.setAttribute('aria-pressed', String(saved));
  button.textContent = saved ? 'En mi garaje' : 'Añadir a mi garaje';
}

function renderGarage() {
  const saved = vehicles.filter((vehicle) => garage.has(vehicle.id)).sort(bySpeed);
  garageEmpty.hidden = saved.length > 0;
  garageList.replaceChildren(...saved.map((vehicle) => {
    const item = document.createElement('li');
    const row = document.createElement('div');
    row.className = 'garage-row';
    const name = document.createElement('span');
    name.textContent = vehicle.name;
    const speed = document.createElement('strong');
    speed.textContent = vehicle.speed + ' km/h';
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'garage-action';
    remove.textContent = 'Quitar';
    remove.setAttribute('aria-label', 'Quitar ' + vehicle.name + ' del garaje');
    remove.addEventListener('click', () => {
      if (setGarageVehicle(vehicle, false)) {
        render();
        (garageList.querySelector('button') || search).focus();
      }
    });
    row.append(name, speed, remove);
    item.append(row);
    return item;
  }));
}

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
  const garageButton = document.createElement('button');
  garageButton.type = 'button';
  garageButton.className = 'garage-action';
  updateGarageButton(garageButton, vehicle);
  garageButton.addEventListener('click', () => {
    if (setGarageVehicle(vehicle, !garage.has(vehicle.id))) {
      updateGarageButton(garageButton, vehicle);
    }
  });
  details.append(garageButton);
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

renderGarage();
window.addEventListener('storage', (event) => {
  if (event.key === garageKey || event.key === null) {
    garage = readGarage();
    renderGarage();
    render();
  }
});
