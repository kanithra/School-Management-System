import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getStudents, getTasks } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { FaHandSparkles } from "react-icons/fa";
import '../styles/dashboard.css';  
import { BiTaskX } from 'react-icons/bi';
import { PiStudentFill } from 'react-icons/pi';

const DashboardPage = () => {
  const { userInfo } = useAuth();
  const [students, setStudents] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [studRes, taskRes] = await Promise.all([getStudents(), getTasks()]);
        setStudents(studRes.data);
        setTasks(taskRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const pendingTasks = tasks.filter(t => t.status === 'pending').length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div className="page">
      <div className="page-header">
        <h2><span className='icon'><FaHandSparkles  /> </span>Welcome, {userInfo?.name}</h2>
        <span className="dashboard-date">
          {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </span>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="number">{students.length}</div>
          <div className="label">Total Students</div>
        </div>
        <div className="stat-card">
          <div className="number">{tasks.length}</div>
          <div className="label">Total Tasks</div>
        </div>
        <div className="stat-card orange">
          <div className="number">{pendingTasks}</div>
          <div className="label">Pending Tasks</div>
        </div>
        <div className="stat-card green">
          <div className="number">{completedTasks}</div>
          <div className="label">Completed Tasks</div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="recent-section">
          <div className="section-header">
            <h3>Recent Students</h3>
            <Link to="/students" className="view-link">View All →</Link>
          </div>

          {students.length === 0 ? (
            <div className="empty-state"><div className="icon"><PiStudentFill /></div><p>No students yet</p></div>
          ) : (
            students.slice(0, 5).map(s => (
              <div key={s._id} className="list-row">
                <span className="primary-text">{s.name}</span>
                <span className="secondary-text">Class {s.class} | {s.rollNumber}</span>
              </div>
            ))
          )}
        </div>

        <div className="recent-section">
          <div className="section-header">
            <h3>Recent Tasks</h3>
            <Link to="/tasks" className="view-link">View All →</Link>
          </div>

          {tasks.length === 0 ? (
            <div className="empty-state"><div className="icon"><BiTaskX /></div><p>No tasks yet</p></div>
          ) : (
            tasks.slice(0, 5).map(t => (
              <div key={t._id} className="list-row">
                <div>
                  <span className="primary-text">{t.title}</span>
                  <div className="task-subtext">{t.student?.name}</div>
                </div>
                <span className={`badge badge-${t.status}`}>{t.status}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;