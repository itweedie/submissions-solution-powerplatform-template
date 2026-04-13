import { v4 as uuidv4 } from 'uuid';

export class StateStore {
  constructor() {
    this._store = new Map();
  }

  _key(serviceId, submissionId) {
    return `${serviceId}::${submissionId}`;
  }

  createSubmission(serviceId) {
    const submissionId = uuidv4();
    const submission = {
      submissionId,
      serviceId,
      answers: {},
      taskStatus: {},
      status: 'inProgress',
      createdAt: new Date().toISOString(),
      reference: null
    };
    this._store.set(this._key(serviceId, submissionId), submission);
    return submission;
  }

  getSubmission(serviceId, submissionId) {
    return this._store.get(this._key(serviceId, submissionId)) || null;
  }

  saveAnswers(serviceId, submissionId, pageId, answers) {
    const submission = this.getSubmission(serviceId, submissionId);
    if (!submission) throw new Error(`Submission not found: ${submissionId}`);
    submission.answers[pageId] = { ...answers };
    return submission;
  }

  getAnswers(serviceId, submissionId) {
    const submission = this.getSubmission(serviceId, submissionId);
    if (!submission) return null;
    return submission.answers;
  }

  getTaskStatus(serviceId, submissionId) {
    const submission = this.getSubmission(serviceId, submissionId);
    if (!submission) return null;
    return submission.taskStatus;
  }

  updateTaskStatus(serviceId, submissionId, taskId, status) {
    const submission = this.getSubmission(serviceId, submissionId);
    if (!submission) throw new Error(`Submission not found: ${submissionId}`);
    submission.taskStatus[taskId] = status;
    return submission;
  }

  completeSubmission(serviceId, submissionId, reference) {
    const submission = this.getSubmission(serviceId, submissionId);
    if (!submission) throw new Error(`Submission not found: ${submissionId}`);
    submission.status = 'submitted';
    submission.reference = reference;
    submission.submittedAt = new Date().toISOString();
    return submission;
  }
}

export const stateStore = new StateStore();
