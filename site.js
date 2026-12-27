const projects = [...document.querySelectorAll('.grid a')];
const photo = document.querySelector('#hero-photo');
let active = -1;
function changeProject(step) {
  if (active === -1) active = step > 0 ? -1 : 0;
  active = (active + step + projects.length) % projects.length;
  const project = projects[active];
  const image = project.querySelector('img');
  photo.src = image.src;
  photo.alt = image.alt;
  document.querySelector('#caption').textContent = project.firstChild.nextSibling.textContent.trim();
}
document.querySelector('#prev').onclick = () => changeProject(-1);
document.querySelector('#next').onclick = () => changeProject(1);

const form = document.querySelector('form');
const status = form.querySelector('[role=status]');
const submit = form.querySelector('button');
const preview = location.hostname === 'yermusevych.github.io';
if (preview) {
  form.querySelector('.preview-note').hidden = false;
  submit.firstChild.textContent = 'Try demo form ';
}
submit.disabled = false;
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (preview) {
    status.textContent = 'Demo complete. To request a quote, message James and Tia on Instagram.';
    return;
  }
  submit.disabled = true;
  status.textContent = 'Sending…';
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: {Accept: 'application/json'},
      body: new URLSearchParams(new FormData(form))
    });
    if (!response.ok || !(await response.json()).ok) throw Error();
    form.reset();
    status.textContent = 'Thank you! Your inquiry has been saved.';
  } catch {
    status.textContent = 'Your inquiry could not be saved. Please try again or contact us on Instagram.';
  } finally {
    submit.disabled = false;
  }
});
