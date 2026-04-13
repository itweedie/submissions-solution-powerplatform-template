import { validatePage } from '../src/server/engine/validationEngine.js';

describe('Validation engine', () => {
  test('required: fails for empty value', () => {
    const result = validatePage([{ id: 'name', type: 'text', label: 'Name', validation: [{ type: 'required', message: 'Enter name' }] }], {});
    expect(result.valid).toBe(false);
    expect(result.errors[0].field).toBe('name');
    expect(result.errors[0].message).toBe('Enter name');
  });

  test('required: passes for non-empty value', () => {
    const result = validatePage([{ id: 'name', type: 'text', label: 'Name', validation: [{ type: 'required', message: 'Enter name' }] }], { name: 'Alice' });
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  test('minLength: fails when too short', () => {
    const result = validatePage([{ id: 'code', type: 'text', label: 'Code', validation: [{ type: 'minLength', value: 4, message: 'Too short' }] }], { code: 'ab' });
    expect(result.valid).toBe(false);
  });

  test('maxLength: fails when too long', () => {
    const result = validatePage([{ id: 'desc', type: 'textarea', label: 'Desc', validation: [{ type: 'maxLength', value: 5, message: 'Too long' }] }], { desc: 'abcdefgh' });
    expect(result.valid).toBe(false);
  });

  test('pattern: fails for invalid email', () => {
    const result = validatePage([{ id: 'email', type: 'email', label: 'Email', validation: [{ type: 'pattern', value: '^[^@]+@[^@]+\\.[^@]+$', message: 'Invalid email' }] }], { email: 'notanemail' });
    expect(result.valid).toBe(false);
  });

  test('pattern: passes for valid email', () => {
    const result = validatePage([{ id: 'email', type: 'email', label: 'Email', validation: [{ type: 'pattern', value: '^[^@]+@[^@]+\\.[^@]+$', message: 'Invalid email' }] }], { email: 'test@example.com' });
    expect(result.valid).toBe(true);
  });

  test('numeric: fails for non-numeric', () => {
    const result = validatePage([{ id: 'age', type: 'text', label: 'Age', validation: [{ type: 'numeric', message: 'Must be numeric' }] }], { age: 'abc' });
    expect(result.valid).toBe(false);
  });

  test('multiple errors: returns one error per field', () => {
    const result = validatePage([
      { id: 'a', type: 'text', label: 'A', validation: [{ type: 'required', message: 'Req A' }] },
      { id: 'b', type: 'text', label: 'B', validation: [{ type: 'required', message: 'Req B' }] }
    ], {});
    expect(result.errors).toHaveLength(2);
  });
});
