function taskToFront(tasks, index) {
  let returnArrayResult = [];

  if (index === 0) {
    returnArrayResult = tasks;
  } else {
    let selectedTask = tasks[index];
    const tasksBefore = tasks.slice(0, index);
    const tasksAfter = tasks.slice(index + 1);
    returnArrayResult = [selectedTask, ...tasksBefore, ...tasksAfter]
  }

  return returnArrayResult;
}
