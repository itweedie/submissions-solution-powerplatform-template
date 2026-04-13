function escape(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

function renderQuestion(question, answers, errors) {
  const value = answers[question.id] || '';
  const error = errors.find(e => e.field === question.id);
  const hintId = question.hint ? `${question.id}-hint` : null;
  const errorId = error ? `${question.id}-error` : null;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ');
  const formGroupClass = error ? 'govuk-form-group govuk-form-group--error' : 'govuk-form-group';

  const hintHtml = question.hint
    ? `<div id="${escape(question.id)}-hint" class="govuk-hint">${escape(question.hint)}</div>` : '';
  const errorHtml = error
    ? `<p id="${escape(question.id)}-error" class="govuk-error-message"><span class="govuk-visually-hidden">Error:</span> ${escape(error.message)}</p>` : '';

  switch (question.type) {
    case 'text':
    case 'email':
    case 'tel':
      return `<div class="${formGroupClass}">
        <label class="govuk-label" for="${escape(question.id)}">${escape(question.label)}</label>
        ${hintHtml}${errorHtml}
        <input class="govuk-input${error ? ' govuk-input--error' : ''}" id="${escape(question.id)}" name="${escape(question.id)}" type="${escape(question.type)}" value="${escape(value)}"${describedBy ? ` aria-describedby="${escape(describedBy)}"` : ''}>
      </div>`;
    case 'textarea':
      return `<div class="${formGroupClass}">
        <label class="govuk-label" for="${escape(question.id)}">${escape(question.label)}</label>
        ${hintHtml}${errorHtml}
        <textarea class="govuk-textarea${error ? ' govuk-textarea--error' : ''}" id="${escape(question.id)}" name="${escape(question.id)}" rows="5"${describedBy ? ` aria-describedby="${escape(describedBy)}"` : ''}>${escape(value)}</textarea>
      </div>`;
    case 'radio':
      return `<div class="${formGroupClass}">
        <fieldset class="govuk-fieldset"${describedBy ? ` aria-describedby="${escape(describedBy)}"` : ''}>
          <legend class="govuk-fieldset__legend govuk-fieldset__legend--m">
            <h2 class="govuk-fieldset__heading">${escape(question.label)}</h2>
          </legend>
          ${hintHtml}${errorHtml}
          <div class="govuk-radios">
            ${(question.options || []).map(opt => `
            <div class="govuk-radios__item">
              <input class="govuk-radios__input" id="${escape(question.id)}-${escape(opt.value)}" name="${escape(question.id)}" type="radio" value="${escape(opt.value)}"${value === opt.value ? ' checked' : ''}>
              <label class="govuk-label govuk-radios__label" for="${escape(question.id)}-${escape(opt.value)}">${escape(opt.label)}</label>
            </div>`).join('')}
          </div>
        </fieldset>
      </div>`;
    case 'checkbox': {
      const values = Array.isArray(value) ? value : (value ? [value] : []);
      return `<div class="${formGroupClass}">
        <fieldset class="govuk-fieldset"${describedBy ? ` aria-describedby="${escape(describedBy)}"` : ''}>
          <legend class="govuk-fieldset__legend govuk-fieldset__legend--m">
            <h2 class="govuk-fieldset__heading">${escape(question.label)}</h2>
          </legend>
          ${hintHtml}${errorHtml}
          <div class="govuk-checkboxes">
            ${(question.options || []).map(opt => `
            <div class="govuk-checkboxes__item">
              <input class="govuk-checkboxes__input" id="${escape(question.id)}-${escape(opt.value)}" name="${escape(question.id)}" type="checkbox" value="${escape(opt.value)}"${values.includes(opt.value) ? ' checked' : ''}>
              <label class="govuk-label govuk-checkboxes__label" for="${escape(question.id)}-${escape(opt.value)}">${escape(opt.label)}</label>
            </div>`).join('')}
          </div>
        </fieldset>
      </div>`;
    }
    case 'date': {
      const day = answers[`${question.id}-day`] || '';
      const month = answers[`${question.id}-month`] || '';
      const year = answers[`${question.id}-year`] || '';
      const dateDescribedBy = [hintId, errorId].filter(Boolean).join(' ');
      return `<div class="${formGroupClass}">
        <fieldset class="govuk-fieldset" role="group"${dateDescribedBy ? ` aria-describedby="${escape(dateDescribedBy)}"` : ''}>
          <legend class="govuk-fieldset__legend govuk-fieldset__legend--m">
            <h2 class="govuk-fieldset__heading">${escape(question.label)}</h2>
          </legend>
          ${hintHtml}${errorHtml}
          <div class="govuk-date-input" id="${escape(question.id)}">
            <div class="govuk-date-input__item">
              <div class="govuk-form-group">
                <label class="govuk-label govuk-date-input__label" for="${escape(question.id)}-day">Day</label>
                <input class="govuk-input govuk-date-input__input govuk-input--width-2${error ? ' govuk-input--error' : ''}" id="${escape(question.id)}-day" name="${escape(question.id)}-day" type="text" inputmode="numeric" value="${escape(day)}">
              </div>
            </div>
            <div class="govuk-date-input__item">
              <div class="govuk-form-group">
                <label class="govuk-label govuk-date-input__label" for="${escape(question.id)}-month">Month</label>
                <input class="govuk-input govuk-date-input__input govuk-input--width-2${error ? ' govuk-input--error' : ''}" id="${escape(question.id)}-month" name="${escape(question.id)}-month" type="text" inputmode="numeric" value="${escape(month)}">
              </div>
            </div>
            <div class="govuk-date-input__item">
              <div class="govuk-form-group">
                <label class="govuk-label govuk-date-input__label" for="${escape(question.id)}-year">Year</label>
                <input class="govuk-input govuk-date-input__input govuk-input--width-4${error ? ' govuk-input--error' : ''}" id="${escape(question.id)}-year" name="${escape(question.id)}-year" type="text" inputmode="numeric" value="${escape(year)}">
              </div>
            </div>
          </div>
        </fieldset>
      </div>`;
    }
    default:
      return '';
  }
}

function renderErrorSummary(errors) {
  if (!errors || errors.length === 0) return '';
  return `<div class="govuk-error-summary" data-module="govuk-error-summary" role="alert" aria-labelledby="error-summary-title" tabindex="-1" id="error-summary">
    <h2 class="govuk-error-summary__title" id="error-summary-title">There is a problem</h2>
    <div class="govuk-error-summary__body">
      <ul class="govuk-list govuk-error-summary__list">
        ${errors.map(e => `<li><a href="#${escape(e.field)}">${escape(e.message)}</a></li>`).join('')}
      </ul>
    </div>
  </div>`;
}

function renderCheckAnswers(page, journey, allAnswers) {
  const sections = page.sections || [];
  const pages = journey.pages || {};
  const flat = {};
  for (const pageAnswers of Object.values(allAnswers)) {
    Object.assign(flat, pageAnswers);
  }
  const rows = sections.map(section => {
    const fieldRows = section.fields.map(fieldId => {
      let label = fieldId;
      for (const p of Object.values(pages)) {
        const q = (p.questions || []).find(q => q.id === fieldId);
        if (q) { label = q.label; break; }
      }
      return `<tr class="govuk-table__row">
        <th scope="row" class="govuk-table__header">${escape(label)}</th>
        <td class="govuk-table__cell">${escape(flat[fieldId] || '')}</td>
        <td class="govuk-table__cell"><a class="govuk-link" href="?edit=${escape(fieldId)}">Change<span class="govuk-visually-hidden"> ${escape(label)}</span></a></td>
      </tr>`;
    }).join('');
    return `<h2 class="govuk-heading-m">${escape(section.heading)}</h2>
    <table class="govuk-table">
      <tbody class="govuk-table__body">${fieldRows}</tbody>
    </table>`;
  }).join('');
  return `${rows}
  <form method="post">
    <button type="submit" class="govuk-button">Accept and submit</button>
  </form>`;
}

function renderConfirmation(page) {
  return `<div class="govuk-panel govuk-panel--confirmation">
    <h1 class="govuk-panel__title">${escape(page.heading)}</h1>
  </div>
  <p class="govuk-body">${escape(page.body)}</p>`;
}

function renderTaskList(taskGroups) {
  return taskGroups.map(group => `
    <h2 class="govuk-heading-m">${escape(group.title)}</h2>
    <ul class="govuk-task-list">
      ${group.tasks.map(task => {
        const tagClass = {
          completed: 'govuk-tag',
          inProgress: 'govuk-tag govuk-tag--light-blue',
          notStarted: 'govuk-tag govuk-tag--grey',
          cannotStartYet: 'govuk-tag govuk-tag--grey'
        }[task.status] || 'govuk-tag govuk-tag--grey';
        const statusLabel = {
          completed: 'Completed',
          inProgress: 'In progress',
          notStarted: 'Not yet started',
          cannotStartYet: 'Cannot start yet'
        }[task.status] || task.status;
        const canStart = task.status !== 'cannotStartYet';
        const titleHtml = canStart
          ? `<a class="govuk-link govuk-task-list__link" href="${escape(task.pages[0])}">${escape(task.title)}</a>`
          : escape(task.title);
        return `<li class="govuk-task-list__item">
          <span class="govuk-task-list__name-and-hint">${titleHtml}</span>
          <strong class="${tagClass}">${statusLabel}</strong>
        </li>`;
      }).join('')}
    </ul>`).join('');
}

export function renderPage(page, journey, answers, errors, theme) {
  const errorSummary = renderErrorSummary(errors);
  let content;
  if (page.type === 'checkAnswers') {
    content = renderCheckAnswers(page, journey, answers);
  } else if (page.type === 'confirmation') {
    content = renderConfirmation(page);
  } else if (page.type === 'taskList') {
    content = renderTaskList(page.taskGroups || []);
  } else {
    const questionsHtml = (page.questions || []).map(q => renderQuestion(q, answers[page.id] || {}, errors)).join('');
    content = `<form method="post">
      ${questionsHtml}
      <button type="submit" class="govuk-button">Continue</button>
    </form>`;
  }

  return `<!DOCTYPE html>
<html lang="en" class="govuk-template">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(page.title)} - GOV.UK</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/govuk-frontend@5.3.1/dist/govuk/govuk-frontend.min.css">
</head>
<body class="govuk-template__body">
  <a href="#main-content" class="govuk-skip-link">Skip to main content</a>
  <header class="govuk-header" role="banner">
    <div class="govuk-header__container govuk-width-container">
      <div class="govuk-header__logo">
        <a href="/" class="govuk-header__link govuk-header__link--homepage">GOV.UK</a>
      </div>
    </div>
  </header>
  <div class="govuk-width-container">
    <main class="govuk-main-wrapper" id="main-content">
      <div class="govuk-grid-row">
        <div class="govuk-grid-column-two-thirds">
          ${errorSummary}
          <h1 class="govuk-heading-l">${escape(page.title)}</h1>
          ${content}
        </div>
      </div>
    </main>
  </div>
  <footer class="govuk-footer" role="contentinfo">
    <div class="govuk-width-container">
      <div class="govuk-footer__meta">
        <div class="govuk-footer__meta-item govuk-footer__meta-item--grow">
          <span class="govuk-footer__licence-description">All content is available under the <a class="govuk-footer__link" href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/" rel="license">Open Government Licence v3.0</a>, except where otherwise stated</span>
        </div>
      </div>
    </div>
  </footer>
</body>
</html>`;
}

export default { renderPage };
