import { FILTER_ALL } from "../constants/taskConstants";

// search, status and priority according to filter values
const filterTasks = (tasks, { search, status, priority }) => {
  const query = search.trim().toLowerCase();

  return tasks.filter((task) => {
  
    const matchesSearch = task.title.toLowerCase().includes(query);
    
    const matchesStatus = status === FILTER_ALL || task.status === status;
    const matchesPriority =
      priority === FILTER_ALL || task.priority === priority;

    return matchesSearch && matchesStatus && matchesPriority;
  });
};

export default filterTasks;