const app = document.getElementById('app');

async function navigate(path) {
  window.history.pushState({}, '', path);
  await render(path);
}

async function render(path) {
  if (path === '/' || path === '') {
    await renderHome();
  } else if (path.startsWith('/services/')) {
    const parts = path.split('/').filter(Boolean);
    if (parts.length === 2) {
      await renderServiceHome(parts[1]);
    }
  }
}

async function renderHome() {
  try {
    const res = await fetch('/api/services');
    const services = await res.json();
    app.innerHTML = `
      <div class="govuk-grid-row">
        <div class="govuk-grid-column-two-thirds">
          <h1 class="govuk-heading-l">Available services</h1>
          <ul class="govuk-list govuk-list--bullet">
            ${services.map(s => `<li><a class="govuk-link" href="/services/${s.serviceId}" data-spa-link>${s.name}</a></li>`).join('')}
          </ul>
        </div>
      </div>`;
    document.title = 'Available Services - GOV.UK';
    attachLinks();
  } catch (e) {
    app.innerHTML = `<p class="govuk-body">Failed to load services.</p>`;
  }
}

async function renderServiceHome(serviceId) {
  try {
    const res = await fetch(`/api/services/${serviceId}`);
    if (!res.ok) { app.innerHTML = `<p class="govuk-body">Service not found.</p>`; return; }
    const svc = await res.json();
    app.innerHTML = `
      <div class="govuk-grid-row">
        <div class="govuk-grid-column-two-thirds">
          <h1 class="govuk-heading-l">${escapeHtml(svc.name)}</h1>
          <p class="govuk-body">${escapeHtml(svc.description)}</p>
          <a href="/" class="govuk-link" data-spa-link>Back to all services</a>
        </div>
      </div>`;
    document.title = `${svc.name} - GOV.UK`;
    attachLinks();
  } catch (e) {
    app.innerHTML = `<p class="govuk-body">Error loading service.</p>`;
  }
}

function escapeHtml(str) {
  const d = document.createElement('div');
  d.appendChild(document.createTextNode(str || ''));
  return d.innerHTML;
}

function attachLinks() {
  document.querySelectorAll('[data-spa-link]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      navigate(link.getAttribute('href'));
    });
  });
}

window.addEventListener('popstate', () => render(window.location.pathname));

document.addEventListener('click', e => {
  const link = e.target.closest('[data-spa-link]');
  if (link) {
    e.preventDefault();
    navigate(link.getAttribute('href'));
  }
});

render(window.location.pathname);
