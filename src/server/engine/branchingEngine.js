export function getNextPage(page, answers) {
  if (!page.branching || page.branching.length === 0) return page.next;
  for (const branch of page.branching) {
    if (evaluateCondition(branch.condition, answers)) {
      return branch.next;
    }
  }
  return page.next;
}

function evaluateCondition(condition, answers) {
  const flat = flattenAnswers(answers);
  const fieldValue = flat[condition.field];
  const condValue = condition.value;

  switch (condition.operator) {
    case 'equals':
      return String(fieldValue) === String(condValue);
    case 'notEquals':
      return String(fieldValue) !== String(condValue);
    case 'contains':
      return Array.isArray(fieldValue) ? fieldValue.includes(condValue) : String(fieldValue).includes(condValue);
    case 'greaterThan':
      return Number(fieldValue) > Number(condValue);
    case 'lessThan':
      return Number(fieldValue) < Number(condValue);
    case 'in':
      return Array.isArray(condValue) ? condValue.includes(fieldValue) : false;
    default:
      return false;
  }
}

function flattenAnswers(answers) {
  const flat = {};
  for (const pageAnswers of Object.values(answers)) {
    Object.assign(flat, pageAnswers);
  }
  return flat;
}

export default { getNextPage };
