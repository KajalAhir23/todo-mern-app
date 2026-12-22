// priority values
export const PRIORITY = {
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
};

// status values
export const STATUS = {
  PENDING: "Pending",
  COMPLETED: "Completed",
};

// dropdown options using object values
export const PRIORITIES = Object.values(PRIORITY);
export const STATUSES = Object.values(STATUS);

// form default values
export const DEFAULT_PRIORITY = PRIORITY.MEDIUM;
export const DEFAULT_STATUS = STATUS.PENDING;

// filter all values
export const FILTER_ALL = "All";

// filters starting values
export const DEFAULT_FILTERS = {
  search: "",
  status: FILTER_ALL,
  priority: FILTER_ALL,
};