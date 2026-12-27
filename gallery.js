const viewer = document.querySelector('dialog');
const photo = viewer.querySelector('img');

for (const card of document.querySelectorAll('.grid button')) {
  card.addEventListener('click', () => {
    const image = card.querySelector('img');
    photo.src = image.src;
    photo.alt = image.alt;
    viewer.querySelector('p').textContent = image.nextSibling.textContent.trim();
    viewer.showModal();
  });
}
viewer.querySelector('button').onclick = () => viewer.close();
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
