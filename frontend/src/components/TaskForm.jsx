import { useState, useEffect } from "react";

const INITIAL = {
  title: "",
  description: "",
  status: "todo",
  priority: "medium",
  dueDate: "",
  tags: "",
};

const ERRORS_INIT = { title: "", description: "" };

export default function TaskForm({ task, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState(ERRORS_INIT);

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || "",
        description: task.description || "",
        status: task.status || "todo",
        priority: task.priority || "medium",
        dueDate: task.dueDate ? task.dueDate.split("T")[0] : "",
        tags: Array.isArray(task.tags) ? task.tags.join(", ") : "",
      });
    } else {
      setForm(INITIAL);
    }
    setErrors(ERRORS_INIT);
  }, [task]);

  const validate = () => {
    const errs = { title: "", description: "" };
    let valid = true;
    if (!form.title.trim()) {
      errs.title = "Title is required";
      valid = false;
    } else if (form.title.trim().length < 2) {
      errs.title = "Title must be at least 2 characters";
      valid = false;
    } else if (form.title.trim().length > 100) {
      errs.title = "Title cannot exceed 100 characters";
      valid = false;
    }
    if (form.description.length > 500) {
      errs.description = "Description cannot exceed 500 characters";
      valid = false;
    }
    setErrors(errs);
    return valid;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const payload = {
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      tags: form.tags ? form.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
      dueDate: form.dueDate || null,
    };
    await onSubmit(payload);
  };

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="title">Title *</label>
        <input
          id="title"
          name="title"
          type="text"
          value={form.title}
          onChange={handleChange}
          placeholder="What needs to be done?"
          className={errors.title ? "input-error" : ""}
          maxLength={100}
          autoFocus
        />
        {errors.title && <span className="field-error">{errors.title}</span>}
        <span className="char-count">{form.title.length}/100</span>
      </div>

      <div className="form-field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Add more details (optional)"
          className={errors.description ? "input-error" : ""}
          rows={3}
          maxLength={500}
        />
        {errors.description && <span className="field-error">{errors.description}</span>}
        <span className="char-count">{form.description.length}/500</span>
      </div>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={form.status} onChange={handleChange}>
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="priority">Priority</label>
          <select id="priority" name="priority" value={form.priority} onChange={handleChange}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="dueDate">Due Date</label>
          <input
            id="dueDate"
            name="dueDate"
            type="date"
            value={form.dueDate}
            onChange={handleChange}
          />
        </div>

        <div className="form-field">
          <label htmlFor="tags">Tags <span className="hint">(comma-separated)</span></label>
          <input
            id="tags"
            name="tags"
            type="text"
            value={form.tags}
            onChange={handleChange}
            placeholder="design, frontend, urgent"
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="button" className="btn-secondary" onClick={onCancel} disabled={loading}>
          Cancel
        </button>
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? "Saving…" : task ? "Update Task" : "Create Task"}
        </button>
      </div>
    </form>
  );
}
