import { stateStore } from '../src/server/engine/stateStore.js';

describe('Service state isolation', () => {
  test('submissions are isolated between services', () => {
    const s1 = stateStore.createSubmission('service-isolation-a');
    const s2 = stateStore.createSubmission('service-isolation-b');
    expect(s1.submissionId).not.toBe(s2.submissionId);
    expect(s1.serviceId).toBe('service-isolation-a');
    expect(s2.serviceId).toBe('service-isolation-b');
  });

  test('saving answers for one service does not affect another', () => {
    const s1 = stateStore.createSubmission('iso-test-a');
    const s2 = stateStore.createSubmission('iso-test-b');
    stateStore.saveAnswers('iso-test-a', s1.submissionId, 'page-1', { name: 'Alice' });
    const answers2 = stateStore.getAnswers('iso-test-b', s2.submissionId);
    expect(answers2['page-1']).toBeUndefined();
  });

  test('cannot access another service submission by id', () => {
    const s1 = stateStore.createSubmission('svc-x');
    const result = stateStore.getSubmission('svc-y', s1.submissionId);
    expect(result).toBeNull();
  });

  test('completing one submission does not affect others', () => {
    const s1 = stateStore.createSubmission('svc-complete-a');
    const s2 = stateStore.createSubmission('svc-complete-b');
    stateStore.completeSubmission('svc-complete-a', s1.submissionId, 'REF-001');
    const s2State = stateStore.getSubmission('svc-complete-b', s2.submissionId);
    expect(s2State.status).toBe('inProgress');
  });
});
