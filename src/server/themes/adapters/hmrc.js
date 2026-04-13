export default {
  key: 'hmrc',
  displayName: 'HM Revenue and Customs',
  baseTheme: 'gds',
  sourceUrl: 'https://design.tax.service.gov.uk/',
  supportedComponents: ['text', 'email', 'tel', 'textarea', 'radio', 'checkbox', 'date', 'checkAnswers', 'confirmation'],
  overriddenComponents: [],
  fallbackStrategy: 'base',
  stylingHooks: {
    primaryColor: '#1d70b8',
    errorColor: '#d4351c',
    focusColor: '#ffdd00',
    fontFamily: '"GDS Transport", arial, sans-serif'
  }
};
