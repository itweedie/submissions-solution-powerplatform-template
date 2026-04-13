import { Router } from 'express';
import { serviceRegistry } from '../registry/serviceRegistry.js';
import { stateStore } from '../engine/stateStore.js';
import { validatePage } from '../engine/validationEngine.js';
import { getNextPage } from '../engine/branchingEngine.js';
import { calculateTaskStatuses, allRequiredTasksComplete } from '../engine/taskListEngine.js';
import { resolveTheme } from '../themes/themeProvider.js';
import { renderPage } from '../renderer/renderer.js';

const router = Router();

router.get('/services', (req, res) => {
  res.json(serviceRegistry.listServices());
});

router.get('/services/:serviceId', (req, res) => {
  const svc = serviceRegistry.getService(req.params.serviceId);
  if (!svc) return res.status(404).json({ error: 'Service not found' });
  res.json(svc);
});

router.get('/services/:serviceId/journey', async (req, res) => {
  const svc = serviceRegistry.getService(req.params.serviceId);
  if (!svc) return res.status(404).json({ error: 'Service not found' });
  const journey = await serviceRegistry.getJourney(req.params.serviceId);
  res.json(journey);
});

router.post('/services/:serviceId/session/start', (req, res) => {
  const svc = serviceRegistry.getService(req.params.serviceId);
  if (!svc) return res.status(404).json({ error: 'Service not found' });
  const submission = stateStore.createSubmission(req.params.serviceId);
  res.json({ submissionId: submission.submissionId });
});

router.get('/services/:serviceId/session/:sessionId/state', (req, res) => {
  const submission = stateStore.getSubmission(req.params.serviceId, req.params.sessionId);
  if (!submission) return res.status(404).json({ error: 'Submission not found' });
  res.json(submission);
});

router.post('/services/:serviceId/session/:sessionId/answers', async (req, res) => {
  const { serviceId, sessionId } = req.params;
  const { pageId, answers } = req.body;
  const svc = serviceRegistry.getService(serviceId);
  if (!svc) return res.status(404).json({ error: 'Service not found' });
  const journey = await serviceRegistry.getJourney(serviceId);
  const page = journey.pages[pageId];
  if (!page) return res.status(404).json({ error: 'Page not found' });

  const { valid, errors } = validatePage(page.questions || [], answers || {});
  if (!valid) return res.status(422).json({ valid: false, errors });

  stateStore.saveAnswers(serviceId, sessionId, pageId, answers || {});
  const allAnswers = stateStore.getAnswers(serviceId, sessionId);
  const next = getNextPage(page, allAnswers);
  res.json({ valid: true, next });
});

router.post('/services/:serviceId/session/:sessionId/submit', async (req, res) => {
  const { serviceId, sessionId } = req.params;
  const submission = stateStore.getSubmission(serviceId, sessionId);
  if (!submission) return res.status(404).json({ error: 'Submission not found' });
  const svc = serviceRegistry.getService(serviceId);
  const journey = await serviceRegistry.getJourney(serviceId);

  if (svc.journeyType === 'taskList' && !allRequiredTasksComplete(journey, submission.taskStatus)) {
    return res.status(422).json({ error: 'Not all required tasks are complete' });
  }

  const pages = journey.pages || {};
  const confirmationPage = Object.values(pages).find(p => p.type === 'confirmation');
  const prefix = confirmationPage ? confirmationPage.referencePrefix || 'REF' : 'REF';
  const reference = `${prefix}-${Date.now().toString(36).toUpperCase()}`;
  stateStore.completeSubmission(serviceId, sessionId, reference);
  res.json({ reference, status: 'submitted' });
});

router.get('/services/:serviceId/session/:sessionId/validate/:pageId', async (req, res) => {
  const { serviceId, sessionId, pageId } = req.params;
  const journey = await serviceRegistry.getJourney(serviceId);
  const page = journey.pages[pageId];
  if (!page) return res.status(404).json({ error: 'Page not found' });
  const allAnswers = stateStore.getAnswers(serviceId, sessionId) || {};
  const pageAnswers = allAnswers[pageId] || {};
  const result = validatePage(page.questions || [], pageAnswers);
  res.json(result);
});

router.get('/themes/:themeKey', (req, res) => {
  try {
    const theme = resolveTheme(req.params.themeKey, null);
    res.json(theme);
  } catch (e) {
    res.status(404).json({ error: e.message });
  }
});

export default router;
