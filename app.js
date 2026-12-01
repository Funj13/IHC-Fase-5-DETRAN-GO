const state = { plate: '', renavam: '', selected: new Set() };
const money = value => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const debts = { ipva: { name: 'IPVA 2026', value: 850 }, lic: { name: 'Licenciamento 2026', value: 168.6 } };
const total = () => [...state.selected].reduce((sum, key) => sum + debts[key].value, 0);

function show(id) {
  document.querySelectorAll('.screen').forEach(screen => screen.classList.toggle('active', screen.id === id));
  document.querySelector('.device').scrollTo({ top: 0, behavior: 'instant' });
  if (id === 'debts') renderDebts();
  if (id === 'review') renderReview();
  if (id === 'pix') renderPix();
  if (id === 'confirmed') renderConfirmation();
}
function renderDebts() {
  document.querySelector('#vehicle-info').textContent = `Placa ${state.plate} • Renavam ${state.renavam}`;
  document.querySelectorAll('[data-debt]').forEach(input => input.checked = state.selected.has(input.dataset.debt));
  document.querySelector('#selected-total').textContent = money(total());
}
function renderReview() {
  const items = [...state.selected].map(key => `<div class="review-item"><span>${debts[key].name}</span><b>${money(debts[key].value)}</b></div>`).join('');
  document.querySelector('#review-items').innerHTML = items;
  document.querySelector('#review-total').textContent = money(total());
}
function renderPix() { document.querySelector('#pix-total').textContent = money(total()); }
function renderConfirmation() {
  document.querySelector('#confirmation-total').textContent = money(total());
  document.querySelector('#confirmation-items').textContent = [...state.selected].map(key => debts[key].name).join(' • ');
}

document.querySelectorAll('[data-nav]').forEach(button => button.addEventListener('click', () => show(button.dataset.nav)));
document.querySelector('#consult-form').addEventListener('submit', event => {
  event.preventDefault();
  state.plate = document.querySelector('#plate').value.trim().toUpperCase();
  state.renavam = document.querySelector('#renavam').value.trim();
  if (state.plate === 'ABC1D23' && state.renavam === '12345678901') show('debts');
  else if (state.plate === 'XYZ9Z99' && state.renavam === '10987654321') show('no-debts');
  else show('invalid');
});
document.querySelectorAll('[data-debt]').forEach(input => input.addEventListener('change', () => {
  input.checked ? state.selected.add(input.dataset.debt) : state.selected.delete(input.dataset.debt);
  document.querySelector('#selected-total').textContent = money(total());
}));
document.querySelector('#review-button').addEventListener('click', () => state.selected.size ? show('review') : show('no-selection'));
document.querySelector('#generate-pix').addEventListener('click', () => show('pix'));
document.querySelector('#copy-pix').addEventListener('click', () => { document.querySelector('#copy-feedback').textContent = 'Código copiado (simulação). Aguardando pagamento.'; });
document.querySelector('#expire-pix').addEventListener('click', () => show('expired'));
document.querySelector('#confirm-pix').addEventListener('click', () => show('confirmed'));
document.querySelector('#regenerate-pix').addEventListener('click', () => show('pix'));

if (new URLSearchParams(location.search).get('moderator') === '1') document.querySelector('.moderator').hidden = false;
