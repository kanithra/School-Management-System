import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BiSolidSchool } from "react-icons/bi";
import { IoPersonOutline } from "react-icons/io5";
const Navbar = () => {
  const { userInfo, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <h1><span className='icon'><BiSolidSchool /></span> School Management System</h1>
      <div className="nav-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/students">Students</Link>
        <Link to="/tasks">Tasks</Link>
        <span style={{ color: '#90cdf4', fontSize: '0.80rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
          {userInfo?.name}</span>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;
