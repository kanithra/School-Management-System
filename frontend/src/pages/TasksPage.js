import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { getTasks, getStudents, createTask, updateTask, markTaskComplete, deleteTask } from '../services/api';
import { MdOutlineTask, MdTask } from "react-icons/md";
import { LiaTasksSolid } from "react-icons/lia";
import '../styles/tasks.css';
import { BiTaskX } from 'react-icons/bi';

const emptyForm = { title: '', description: '', student: '', subject: '', dueDate: '' };

const TasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [submitting, setSubmitting] = useState(false);

  const fetchAll = async () => {
    try {
      const [taskRes, studRes] = await Promise.all([getTasks(), getStudents()]);
      setTasks(taskRes.data);
      setStudents(studRes.data);
    } catch (err) {
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const openAdd = () => { setForm(emptyForm); setEditingId(null); setShowModal(true); };
  const openEdit = (t) => {
    setForm({
      title: t.title,
      description: t.description || '',
      student: t.student?._id || '',
      subject: t.subject || '',
      dueDate: t.dueDate ? t.dueDate.split('T')[0] : ''
    });
    setEditingId(t._id);
    setShowModal(true);
  };
  const closeModal = () => { setShowModal(false); setEditingId(null); setForm(emptyForm); };
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.student) return toast.error('Title and Student are required');
    setSubmitting(true);
    try {
      if (editingId) {
        const { data } = await updateTask(editingId, form);
        setTasks(tasks.map(t => t._id === editingId ? data : t));
        toast.success('Task updated!');
      } else {
        const { data } = await createTask(form);
        setTasks([data, ...tasks]);
        toast.success('Task assigned!');
      }
      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleComplete = async (id) => {
    try {
      const { data } = await markTaskComplete(id);
      setTasks(tasks.map(t => t._id === id ? data : t));
      toast.success('Task marked as completed!');
    } catch (err) {
      toast.error('Failed to update task');
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete task "${title}"?`)) return;
    try {
      await deleteTask(id);
      setTasks(tasks.filter(t => t._id !== id));
      toast.success('Task deleted!');
    } catch (err) {
      toast.error('Failed to delete task');
    }
  };

  const filtered = tasks.filter(t => {
    const matchSearch =
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.student?.name?.toLowerCase().includes(search.toLowerCase()) ||
      (t.subject || '').toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || t.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="page">
      <div className="page-header">
        <h2><span className="icon"><MdOutlineTask /></span> Tasks & Assignments</h2>
        <div className="tasks-filter-bar">
          <input
            className="search-bar"
            placeholder="Search by title, student, subject..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <select
            className="tasks-filter-select"
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >
            <option value="all">All Tasks</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
          <button className="btn btn-success" onClick={openAdd}>+ Assign Task</button>
        </div>
      </div>

      <div className="table-container">
        {loading ? (
          <div className="loading">Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="icon"><BiTaskX /></div>
            <p>{search ? 'No matching tasks' : 'No tasks assigned yet'}</p>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>#</th><th>Title</th><th>Student</th><th>Subject</th>
                <th>Due Date</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((t, i) => (
                <tr key={t._id}>
                  <td>{i + 1}</td>
                  <td>
                    <strong>{t.title}</strong>
                    {t.description && (
                      <div className="task-description">{t.description}</div>
                    )}
                  </td>
                  <td>
                    <span>{t.student?.name || '—'}</span>
                    <div className="task-student-class">Class {t.student?.class}</div>
                  </td>
                  <td>{t.subject || '—'}</td>
                  <td>{t.dueDate ? new Date(t.dueDate).toLocaleDateString('en-IN') : '—'}</td>
                  <td><span className={`badge badge-${t.status}`}>{t.status}</span></td>
                  <td>
                    <div className="actions">
                      {t.status === 'pending' && (
                        <button className="btn btn-success btn-sm" onClick={() => handleComplete(t._id)}>✓ Done</button>
                      )}
                      <button className="btn btn-warning btn-sm" onClick={() => openEdit(t)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(t._id, t.title)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3 className="modal-title-icon">
              {editingId
                ? <><span className="icon"><MdTask /></span> Edit Task</>
                : <><span className="icon"><LiaTasksSolid /></span> Assign New Task</>
              }
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Task Title *</label>
                <input name="title" placeholder="e.g. Complete Math Homework" value={form.title} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Assign To (Student) *</label>
                <select name="student" value={form.student} onChange={handleChange}>
                  <option value="">Select Student</option>
                  {students.map(s => (
                    <option key={s._id} value={s._id}>{s.name} – Class {s.class} ({s.rollNumber})</option>
                  ))}
                </select>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Subject</label>
                  <input name="subject" placeholder="e.g. Mathematics" value={form.subject} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Due Date</label>
                  <input name="dueDate" type="date" value={form.dueDate} onChange={handleChange} />
                </div>
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  rows="3"
                  placeholder="Additional instructions..."
                  value={form.description}
                  onChange={handleChange}
                  className="form-textarea"
                />
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-danger" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-success" disabled={submitting}>
                  {submitting ? 'Saving...' : editingId ? 'Update Task' : 'Assign Task'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TasksPage;