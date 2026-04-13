export function calculateTaskStatuses(journey, answers, taskStatus) {
  const taskGroups = journey.taskGroups || [];
  const completedTasks = new Set(Object.keys(taskStatus).filter(id => taskStatus[id] === 'completed'));

  const result = [];
  for (const group of taskGroups) {
    const tasks = group.tasks.map(task => {
      const deps = task.dependsOn || [];
      const depsComplete = deps.every(dep => completedTasks.has(dep));
      let status;
      if (taskStatus[task.id] === 'completed') {
        status = 'completed';
      } else if (!depsComplete) {
        status = 'cannotStartYet';
      } else if (hasPartialAnswers(task, answers)) {
        status = 'inProgress';
      } else {
        status = 'notStarted';
      }
      return { ...task, status };
    });
    result.push({ ...group, tasks });
  }
  return result;
}

function hasPartialAnswers(task, answers) {
  return task.pages.some(pageId => answers[pageId] && Object.keys(answers[pageId]).length > 0);
}

export function allRequiredTasksComplete(journey, taskStatus) {
  const taskGroups = journey.taskGroups || [];
  for (const group of taskGroups) {
    for (const task of group.tasks) {
      if (task.required && taskStatus[task.id] !== 'completed') return false;
    }
  }
  return true;
}

export default { calculateTaskStatuses, allRequiredTasksComplete };
