import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// get all tasks
export const getTasks = async () => {
  const { data } = await api.get("/tasks");
  return data.data;
};

// create a new task
export const createTask = async (task) => {
  const { data } = await api.post("/tasks", task);
  return data.data;
};

// update a task
export const updateTask = async (id, task) => {
  const { data } = await api.put(`/tasks/${id}`, task);
  return data.data;
};

// update task status
export const updateTaskStatus = async (id, status) => {
  const { data } = await api.patch(`/tasks/${id}/status`, { status });
  return data.data;
};

// delete a task
// export const deleteTask = async (id) => {
//   const { data } = await api.delete(`/tasks/${id}`);
//   return data.data;
// };