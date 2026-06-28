import { useState, useEffect, useCallback } from "react";
import { api } from "../utils/api";
import toast from "react-hot-toast";

export function useTasks(filters) {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [tasksRes, statsRes] = await Promise.all([
        api.getTasks(filters),
        api.getStats(),
      ]);
      setTasks(tasksRes.data);
      setStats(statsRes.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const createTask = async (data) => {
    const toastId = toast.loading("Creating task...");
    try {
      const res = await api.createTask(data);
      setTasks((prev) => [res.data, ...prev]);
      setStats((prev) => prev ? { ...prev, total: prev.total + 1, [res.data.status === "todo" ? "todo" : res.data.status === "in-progress" ? "inProgress" : "completed"]: (prev[res.data.status === "todo" ? "todo" : res.data.status === "in-progress" ? "inProgress" : "completed"] || 0) + 1 } : prev);
      toast.success("Task created!", { id: toastId });
      return res.data;
    } catch (err) {
      toast.error(err.message, { id: toastId });
      throw err;
    }
  };

  const updateTask = async (id, data) => {
    const toastId = toast.loading("Saving...");
    try {
      const res = await api.updateTask(id, data);
      setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)));
      toast.success("Task updated!", { id: toastId });
      fetchTasks(); // refresh stats
      return res.data;
    } catch (err) {
      toast.error(err.message, { id: toastId });
      throw err;
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const res = await api.updateStatus(id, status);
      setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)));
      toast.success(`Moved to ${status.replace("-", " ")}`, { icon: "✅" });
      fetchTasks(); // refresh stats
    } catch (err) {
      toast.error(err.message);
    }
  };

  const deleteTask = async (id) => {
    const toastId = toast.loading("Deleting...");
    try {
      await api.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      toast.success("Task deleted", { id: toastId });
      fetchTasks(); // refresh stats
    } catch (err) {
      toast.error(err.message, { id: toastId });
    }
  };

  return { tasks, stats, loading, error, createTask, updateTask, updateStatus, deleteTask, refetch: fetchTasks };
}
