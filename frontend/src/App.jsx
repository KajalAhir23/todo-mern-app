import { useCallback, useEffect, useState } from "react";
import {
  createTask,
  getTasks,
  updateTask,
  updateTaskStatus,
} from "./api/taskApi";
// import { deleteTask } from "./api/taskApi";
import ConfirmDialog from "./components/ConfirmDialog";
import Header from "./components/Header";
import Message from "./components/Message";
import SummaryCards from "./components/SummaryCards";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { LABELS, MESSAGE_TYPE, MESSAGES, THEME } from "./constants/appConstants";
import getErrorMessage from "./utils/getErrorMessage";
import FilterBar from "./components/FilterBar";
import { DEFAULT_FILTERS, FILTER_ALL, STATUS } from "./constants/taskConstants";
import filterTasks from "./utils/filterTasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);
  // form is open or not, if open, which task is being edited
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  // search and filters values
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  // dark mode is on or not
  const [isDark, setIsDark] = useState(false);

  // due date sorting is on or not
  const [sortByDue, setSortByDue] = useState(false);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        setTasks(await getTasks());
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };
    loadTasks();
  }, []);

  // isDark will change then add theme  to page 
  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? THEME.DARK : THEME.LIGHT;
  }, [isDark]);

  // accoring to filter find task 
  const filteredTasks = filterTasks(tasks, filters);
  // task due date
  
  const getDue = (task) =>
    task.dueDate ? new Date(task.dueDate).getTime() : Number.MAX_SAFE_INTEGER; // if no due date then put it at the end of the list

  // if sortByDue is true then sort task according to due date otherwise return filtered task
  const visibleTasks = sortByDue
    ? [...filteredTasks].sort((a, b) => getDue(a) - getDue(b))
    : filteredTasks;

  const hasActiveFilters =
    filters.search.trim() !== "" ||
    filters.status !== FILTER_ALL ||
    filters.priority !== FILTER_ALL;

  const showMessage = (type, text) => setMessage({ type, text });
  const closeMessage = useCallback(() => setMessage(null), []);

  // Add button
  const handleAddClick = () => {
    setTaskToEdit(null);
    setIsFormOpen(true);
  };

  // Edit button
  const handleEdit = (task) => {
    setTaskToEdit(task);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setTaskToEdit(null);
  };

  // form submit
  const handleSaveTask = async (data) => {
    try {
      if (taskToEdit) {
        const updated = await updateTask(taskToEdit._id, data);
        setTasks((prev) =>
          prev.map((t) => (t._id === updated._id ? updated : t))
        );
        showMessage(MESSAGE_TYPE.SUCCESS, MESSAGES.taskUpdated);
      } else {
        const created = await createTask(data);
        // new task will be on top
        setTasks((prev) => [created, ...prev]);
        showMessage(MESSAGE_TYPE.SUCCESS, MESSAGES.taskCreated);
      }
      closeForm();
    } catch (err) {
      showMessage(MESSAGE_TYPE.ERROR, getErrorMessage(err));
    }
  };

  // Pending <-> Completed change button
  const handleToggleStatus = async (task) => {
    const newStatus =
      task.status === STATUS.COMPLETED ? STATUS.PENDING : STATUS.COMPLETED;

    try {
      const updated = await updateTaskStatus(task._id, newStatus);
      setTasks((prev) => prev.map((t) => (t._id === updated._id ? updated : t)));
      showMessage(MESSAGE_TYPE.SUCCESS, MESSAGES.statusUpdated);
    } catch (err) {
      showMessage(MESSAGE_TYPE.ERROR, getErrorMessage(err));
    }
  };

  // delete button
  const handleDelete = (task) => setTaskToDelete(task);

  // delete confirm button
  // const confirmDelete = async () => {
  //   try {
  //     await deleteTask(taskToDelete._id);
  //     setTasks((prev) => prev.filter((t) => t._id !== taskToDelete._id));
  //     showMessage(MESSAGE_TYPE.SUCCESS, MESSAGES.taskDeleted);
  //   } catch (err) {
  //     showMessage(MESSAGE_TYPE.ERROR, getErrorMessage(err));
  //   } finally {
  //     setTaskToDelete(null);
  //   }
  // };

  //delete confirm button without api call from frontend
  const confirmDelete = () => {
    setTasks((prev) => prev.filter((t) => t._id !== taskToDelete._id));
    showMessage(MESSAGE_TYPE.SUCCESS, MESSAGES.taskDeleted);
    setTaskToDelete(null);
  };

  return (
    <div className="container">
      <Header
        onAddClick={handleAddClick}
        isDark={isDark}
        onToggleTheme={() => setIsDark(!isDark)}
      />

      {message && <Message message={message} onClose={closeMessage} />}

      {loading && <p className="state-message">{LABELS.loading}</p>}
      {error && <p className="state-message state-error">{error}</p>}
      {!loading && !error && (
        <>
          <SummaryCards tasks={tasks} />
          <FilterBar
            filters={filters}
            onChange={setFilters}
            onClear={() => setFilters(DEFAULT_FILTERS)}
            hasActiveFilters={hasActiveFilters}
            sortByDue={sortByDue}
            onSortToggle={() => setSortByDue(!sortByDue)}
          />
          <TaskList
            tasks={visibleTasks}
            isFiltered={hasActiveFilters}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onToggleStatus={handleToggleStatus}
          />
        </>
      )}

      {isFormOpen && (
        <TaskForm
          task={taskToEdit}
          onSubmit={handleSaveTask}
          onCancel={closeForm}
        />
      )}

      {taskToDelete && (
        <ConfirmDialog
          title={MESSAGES.confirmDeleteTitle}
          message={MESSAGES.confirmDeleteText(taskToDelete.title)}
          confirmLabel={MESSAGES.confirmDelete}
          cancelLabel={MESSAGES.cancel}
          onConfirm={confirmDelete}
          onCancel={() => setTaskToDelete(null)}
        />
      )}
    </div>
  );
}

export default App;