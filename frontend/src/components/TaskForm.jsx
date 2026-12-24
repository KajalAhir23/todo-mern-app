import { useState } from "react";
import { FORM, MESSAGES } from "../constants/appConstants";
import {
  DEFAULT_PRIORITY,
  DEFAULT_STATUS,
  PRIORITIES,
  STATUSES,
} from "../constants/taskConstants";
import toInputDate from "../utils/toInputDate";
import getToday from "../utils/getToday";

// starting values
const getInitialValues = (task) => ({
  title: task?.title ?? "",
  description: task?.description ?? "",
  dueDate: toInputDate(task?.dueDate),
  priority: task?.priority ?? DEFAULT_PRIORITY,
  status: task?.status ?? DEFAULT_STATUS,
});

// task form for adding/editing task
function TaskForm({ task, onSubmit, onCancel }) {
  const [values, setValues] = useState(() => getInitialValues(task));
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const isEdit = Boolean(task);
  const oldDueDate = toInputDate(task?.dueDate);
  // aaj ki date
  const today = getToday();

  // if any input changes, update the corresponding key
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    // remove error message for that field if user starts typing
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // basic validation: title required
  const validate = () => {
    const newErrors = {};
    if (!values.title.trim()) {
      newErrors.title = FORM.titleRequired;
    }
    if (
      values.dueDate &&
      values.dueDate !== oldDueDate &&
      values.dueDate < today
    ) {
      newErrors.dueDate = FORM.dueDatePast;
    }
    return newErrors;
  };



  const handleSubmit = async (e) => {
    // stop page reload
    e.preventDefault();

    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitting(true);
    try {
      // API call done by parent component, so await it to finish before closing modal
      await onSubmit({
        title: values.title.trim(),
        description: values.description.trim(),
        dueDate: values.dueDate || null,
        priority: values.priority,
        status: values.status,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal modal-wide" role="dialog" aria-modal="true">
        <h3>{isEdit ? FORM.editTitle : FORM.addTitle}</h3>

        {/* noValidate*/}
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="title">{FORM.titleLabel}</label>
            <input
              id="title"
              name="title"
              type="text"
              className={`form-control ${errors.title ? "form-control-error" : ""}`}
              value={values.title}
              onChange={handleChange}
              placeholder={FORM.titlePlaceholder}
              autoFocus
            />
            {errors.title && <p className="form-error">{errors.title}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="description">{FORM.descriptionLabel}</label>
            <textarea
              id="description"
              name="description"
              className="form-control"
              rows="3"
              value={values.description}
              onChange={handleChange}
              placeholder={FORM.descriptionPlaceholder}
            />
          </div>

          {/* <div className="form-group">
            <label htmlFor="dueDate">{FORM.dueDateLabel}</label>
            <input
              id="dueDate"
              name="dueDate"
              type="date"
              className="form-control"
              value={values.dueDate}
              onChange={handleChange}
            />
          </div> */}

          <div className="form-group">
            <label htmlFor="dueDate">{FORM.dueDateLabel}</label>
            <input
              id="dueDate"
              name="dueDate"
              type="date"
              className={`form-control ${errors.dueDate ? "form-control-error" : ""}`}
              value={values.dueDate}
              onChange={handleChange}
              min={today}
            />
            {errors.dueDate && <p className="form-error">{errors.dueDate}</p>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="priority">{FORM.priorityLabel}</label>
              <select
                id="priority"
                name="priority"
                className="form-control"
                value={values.priority}
                onChange={handleChange}
              >
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="status">{FORM.statusLabel}</label>
              <select
                id="status"
                name="status"
                className="form-control"
                value={values.status}
                onChange={handleChange}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-outline"
              onClick={onCancel}
              disabled={submitting}
            >
              {MESSAGES.cancel}
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? FORM.saving : FORM.save}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskForm;