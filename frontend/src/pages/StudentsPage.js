import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { getStudents, createStudent, updateStudent, deleteStudent } from '../services/api';
import { PiStudentFill } from "react-icons/pi";
import { LiaEdit } from "react-icons/lia";
import { AiOutlineUserAdd } from "react-icons/ai";
const emptyForm = { name: '', email: '', class: '', rollNumber: '', phone: '', address: '' };

const StudentsPage = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchStudents = async () => {
    try {
      const { data } = await getStudents();
      setStudents(data);
    } catch (err) {
      toast.error('Failed to fetch students');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchStudents(); }, []);

  const openAdd = () => { setForm(emptyForm); setEditingId(null); setShowModal(true); };
  const openEdit = (s) => { setForm({ name: s.name, email: s.email, class: s.class, rollNumber: s.rollNumber, phone: s.phone || '', address: s.address || '' }); setEditingId(s._id); setShowModal(true); };
  const closeModal = () => { setShowModal(false); setEditingId(null); setForm(emptyForm); };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.class || !form.rollNumber) return toast.error('Please fill required fields');
    setSubmitting(true);
    try {
      if (editingId) {
        const { data } = await updateStudent(editingId, form);
        setStudents(students.map(s => s._id === editingId ? data : s));
        toast.success('Student updated!');
      } else {
        const { data } = await createStudent(form);
        setStudents([data, ...students]);
        toast.success('Student added!');
      }
      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete student "${name}"?`)) return;
    try {
      await deleteStudent(id);
      setStudents(students.filter(s => s._id !== id));
      toast.success('Student deleted!');
    } catch (err) {
      toast.error('Failed to delete student');
    }
  };

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.class.toLowerCase().includes(search.toLowerCase()) ||
    s.rollNumber.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page">
      <div className="page-header">
        <h2><span className='icon'><PiStudentFill /></span> Students</h2>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <input className="search-bar" placeholder="Search by name, class, roll..." value={search} onChange={e => setSearch(e.target.value)} />
          <button className="btn btn-success" onClick={openAdd}>+ Add Student</button>
        </div>
      </div>

      <div className="table-container">
        {loading ? (
          <div className="loading">Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="empty-state"><div className="icon"><PiStudentFill /></div><p>{search ? 'No matching students' : 'No students added yet'}</p></div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>#</th><th>Name</th><th>Email</th><th>Class</th><th>Roll No</th><th>Phone</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s, i) => (
                <tr key={s._id}>
                  <td>{i + 1}</td>
                  <td><strong>{s.name}</strong></td>
                  <td>{s.email}</td>
                  <td>{s.class}</td>
                  <td>{s.rollNumber}</td>
                  <td>{s.phone || '—'}</td>
                  <td>
                    <div className="actions">
                      <button className="btn btn-warning btn-sm" onClick={() => openEdit(s)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(s._id, s.name)}>Delete</button>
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
            <h3 className="modal-title-icon">{editingId  ? <><span className="icon"><LiaEdit /></span> Edit Student</>
            : <><span className="icon"><AiOutlineUserAdd /></span> Add New Student</> }</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Name *</label>
                  <input name="name" placeholder="Full name" value={form.name} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input name="email" type="email" placeholder="student@email.com" value={form.email} onChange={handleChange} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Class *</label>
                  <select name="class" value={form.class} onChange={handleChange}>
                    <option value="">Select Class</option>
                    {['1','2','3','4','5','6','7','8','9','10','11','12'].map(c => <option key={c} value={c}>Class {c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Roll Number *</label>
                  <input name="rollNumber" placeholder="e.g. 2026001" value={form.rollNumber} onChange={handleChange} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Phone</label>
                  <input name="phone" placeholder="Mobile number" value={form.phone} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Address</label>
                  <input name="address" placeholder="Address" value={form.address} onChange={handleChange} />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-danger" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-success" disabled={submitting}>
                  {submitting ? 'Saving...' : editingId ? 'Update' : 'Add Student'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentsPage;
