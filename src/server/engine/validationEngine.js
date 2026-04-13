export function validatePage(questions, answers) {
  const errors = [];
  for (const question of questions) {
    if (!question.validation) continue;
    const value = answers[question.id];
    for (const rule of question.validation) {
      const error = validateRule(question.id, value, rule, answers);
      if (error) {
        errors.push(error);
        break;
      }
    }
  }
  return { valid: errors.length === 0, errors };
}

function validateRule(fieldId, value, rule, answers) {
  const strVal = value !== undefined && value !== null ? String(value) : '';
  switch (rule.type) {
    case 'required':
      if (!strVal.trim()) return { field: fieldId, message: rule.message };
      break;
    case 'minLength':
      if (strVal.trim().length < Number(rule.value)) return { field: fieldId, message: rule.message };
      break;
    case 'maxLength':
      if (strVal.trim().length > Number(rule.value)) return { field: fieldId, message: rule.message };
      break;
    case 'pattern': {
      const pattern = new RegExp(rule.value);
      if (strVal && !pattern.test(strVal)) return { field: fieldId, message: rule.message };
      break;
    }
    case 'email': {
      const atIndex = strVal.indexOf('@');
      const isValid = atIndex > 0 && atIndex < strVal.length - 2 && strVal.lastIndexOf('.') > atIndex + 1;
      if (strVal && !isValid) return { field: fieldId, message: rule.message };
      break;
    }
    case 'numeric':
      if (strVal && !/^\d+(\.\d+)?$/.test(strVal)) return { field: fieldId, message: rule.message };
      break;
    case 'date': {
      const day = answers[`${fieldId}-day`];
      const month = answers[`${fieldId}-month`];
      const year = answers[`${fieldId}-year`];
      if (day && month && year) {
        const d = new Date(`${year}-${String(month).padStart(2,'0')}-${String(day).padStart(2,'0')}`);
        if (isNaN(d.getTime())) return { field: fieldId, message: rule.message };
      }
      break;
    }
  }
  return null;
}

export default { validatePage };
