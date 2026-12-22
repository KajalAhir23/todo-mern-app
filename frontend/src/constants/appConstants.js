// app name
export const APP_NAME = "My To-Do App";

// all texts
export const LABELS = {
    addTask: "+ Add Task",
    totalTasks: "Total Tasks",
    pendingTasks: "Pending Tasks",
    completedTasks: "Completed Tasks",
    loading: "Loading tasks...",
    tasksHeading: "Tasks",
    due: "Due:",
    noDueDate: "No due date",
    edit: "Edit",
    delete: "Delete",
    markComplete: "Mark Complete",
    markPending: "Mark Pending",
    emptyTitle: "No tasks yet",
    emptyMessage: "Click + Add Task to create your first task.",
    noResultsTitle: "No matching tasks",
    noResultsMessage: "Try changing your search or filters.",
    lightMode: "☀️ Light",
    darkMode: "🌙 Dark",

};

// date format (20 Dec 2026)
export const DATE_LOCALE = "en-GB";
export const DATE_OPTIONS = {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
};
// message type
export const MESSAGE_TYPE = {
    SUCCESS: "success",
    ERROR: "error",
};

// message duration (milliseconds)
export const MESSAGE_DURATION_MS = 3000;

// success and confirm dialog text
export const MESSAGES = {
    statusUpdated: "Task status updated",
    taskDeleted: "Task deleted successfully",
    confirmDeleteTitle: "Delete task?",
    confirmDeleteText: (title) =>
        `Are you sure you want to delete ${title}? This cannot be undone.`,
    confirmDelete: "Delete",
    cancel: "Cancel",
    taskCreated: "Task created successfully",
    taskUpdated: "Task updated successfully",
};
// form  labels, placeholders and validation message
export const FORM = {
    addTitle: "Add Task",
    editTitle: "Edit Task",
    titleLabel: "Title *",
    titlePlaceholder: "Enter task title",
    descriptionLabel: "Description",
    descriptionPlaceholder: "Enter a short description",
    dueDateLabel: "Due Date",
    priorityLabel: "Priority",
    statusLabel: "Status",
    titleRequired: "Title is required",
    save: "Save",
    saving: "Saving...",
};
// filter bar text
export const FILTER = {
    searchPlaceholder: "Search tasks by title...",
    status: "Status",
    priority: "Priority",
    clear: "Clear filters",
    sortByDue: "Sort by due date",
};
// theme names
export const THEME = {
    LIGHT: "light",
    DARK: "dark",
};

// in any task if due date is not set then it will show at the end
export const NO_DUE_DATE_SORT_VALUE = "9999-12-31";