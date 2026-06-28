import { useState, useCallback } from "react";
import { Toaster } from "react-hot-toast";
import { useTasks } from "./hooks/useTasks";
import TaskCard from "./components/TaskCard";
import TaskForm from "./components/TaskForm";
import StatsBar from "./components/StatsBar";
import FilterBar from "./components/FilterBar";
import Modal from "./components/Modal";

export default function App() {
  const [filters, setFilters] = useState({ status: "", priority: "", sortBy: "newest", search: "" });
  const [modal, setModal] = useState(null); // null | { mode: 'create' | 'edit', task?: {} }
  const [formLoading, setFormLoading] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const { tasks, stats, loading, error, createTask, updateTask, updateStatus, deleteTask, refetch } = useTasks(filters);

  const openCreate = () => setModal({ mode: "create" });
  const openEdit = useCallback((task) => setModal({ mode: "edit", task }), []);
  const closeModal = () => { setModal(null); setFormLoading(false); };

  const handleSubmit = async (data) => {
    setFormLoading(true);
    try {
      if (modal.mode === "create") {
        await createTask(data);
      } else {
        await updateTask(modal.task._id, data);
      }
      closeModal();
    } catch {
      setFormLoading(false);
    }
  };

  const handleDeleteClick = (id) => setDeleteConfirm(id);
  const handleDeleteConfirm = async () => {
    if (deleteConfirm) {
      await deleteTask(deleteConfirm);
      setDeleteConfirm(null);
    }
  };

  return (
    <div className="app">
      <Toaster
        position="top-right"
        toastOptions={{
          style: { borderRadius: "10px", fontFamily: "Inter, sans-serif", fontSize: "14px" },
          success: { iconTheme: { primary: "#10b981", secondary: "#fff" } },
        }}
      />

      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">⚡</span>
            <span className="logo-text">TaskFlow</span>
          </div>
          <button className="btn-primary btn-add" onClick={openCreate}>
            + New Task
          </button>
        </div>
      </header>

      <main className="app-main">
        {/* Stats */}
        <StatsBar stats={stats} />

        {/* Filters */}
        <FilterBar filters={filters} onChange={setFilters} />

        {/* Task list */}
        <section className="tasks-section" aria-label="Task list">
          {loading && (
            <div className="loading-state">
              <div className="spinner" />
              <p>Loading tasks…</p>
            </div>
          )}

          {error && !loading && (
            <div className="error-state">
              <span className="error-icon">⚠️</span>
              <p>{error}</p>
              <button className="btn-secondary" onClick={refetch}>Try again</button>
            </div>
          )}

          {!loading && !error && tasks.length === 0 && (
            <div className="empty-state">
              <span className="empty-icon">📋</span>
              <h3>No tasks found</h3>
              <p>
                {filters.status || filters.priority || filters.search
                  ? "Try adjusting your filters"
                  : "Add your first task to get started"}
              </p>
              {!filters.status && !filters.priority && !filters.search && (
                <button className="btn-primary" onClick={openCreate}>Create a task</button>
              )}
            </div>
          )}

          {!loading && !error && tasks.length > 0 && (
            <div className="tasks-grid">
              {tasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onEdit={openEdit}
                  onDelete={handleDeleteClick}
                  onStatusChange={updateStatus}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Create / Edit Modal */}
      {modal && (
        <Modal
          title={modal.mode === "create" ? "New Task" : "Edit Task"}
          onClose={closeModal}
        >
          <TaskForm
            task={modal.mode === "edit" ? modal.task : null}
            onSubmit={handleSubmit}
            onCancel={closeModal}
            loading={formLoading}
          />
        </Modal>
      )}

      {/* Delete Confirm Modal */}
      {deleteConfirm && (
        <Modal title="Delete Task?" onClose={() => setDeleteConfirm(null)}>
          <div className="confirm-dialog">
            <p>This action cannot be undone.</p>
            <div className="confirm-actions">
              <button className="btn-secondary" onClick={() => setDeleteConfirm(null)}>Cancel</button>
              <button className="btn-danger" onClick={handleDeleteConfirm}>Delete</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
