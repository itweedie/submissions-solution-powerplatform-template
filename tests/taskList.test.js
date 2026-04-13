import { calculateTaskStatuses, allRequiredTasksComplete } from '../src/server/engine/taskListEngine.js';

const sampleJourney = {
  taskGroups: [
    {
      id: 'group-1',
      title: 'Group 1',
      tasks: [
        { id: 'task-a', title: 'Task A', pages: ['page-1'], required: true, dependsOn: [] },
        { id: 'task-b', title: 'Task B', pages: ['page-2'], required: true, dependsOn: ['task-a'] }
      ]
    }
  ]
};

describe('Task list engine', () => {
  test('tasks without deps start as notStarted', () => {
    const groups = calculateTaskStatuses(sampleJourney, {}, {});
    expect(groups[0].tasks[0].status).toBe('notStarted');
  });

  test('tasks with incomplete deps are cannotStartYet', () => {
    const groups = calculateTaskStatuses(sampleJourney, {}, {});
    expect(groups[0].tasks[1].status).toBe('cannotStartYet');
  });

  test('tasks are inProgress when partial answers exist', () => {
    const answers = { 'page-1': { q: 'val' } };
    const groups = calculateTaskStatuses(sampleJourney, answers, {});
    expect(groups[0].tasks[0].status).toBe('inProgress');
  });

  test('tasks become unlocked when deps complete', () => {
    const groups = calculateTaskStatuses(sampleJourney, {}, { 'task-a': 'completed' });
    expect(groups[0].tasks[1].status).toBe('notStarted');
  });

  test('allRequiredTasksComplete returns false if tasks incomplete', () => {
    expect(allRequiredTasksComplete(sampleJourney, {})).toBe(false);
  });

  test('allRequiredTasksComplete returns true when all done', () => {
    expect(allRequiredTasksComplete(sampleJourney, { 'task-a': 'completed', 'task-b': 'completed' })).toBe(true);
  });
});
