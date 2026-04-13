export default {
  key: 'moj',
  displayName: 'Ministry of Justice',
  baseTheme: 'gds',
  sourceUrl: 'https://design-patterns.service.justice.gov.uk/',
  supportedComponents: ['text', 'email', 'tel', 'textarea', 'radio', 'checkbox', 'date', 'checkAnswers', 'confirmation', 'taskList'],
  overriddenComponents: ['taskList'],
  fallbackStrategy: 'base',
  stylingHooks: {
    primaryColor: '#1d70b8',
    errorColor: '#d4351c',
    focusColor: '#ffdd00',
    fontFamily: '"GDS Transport", arial, sans-serif'
  }
};
