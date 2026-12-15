import { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import Button from '@mui/material/Button';
import MenuIcon from '@mui/icons-material/Menu';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import ListAltIcon from '@mui/icons-material/ListAlt';
import LogoutIcon from '@mui/icons-material/Logout';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import Avatar from './Avatar';
import { currentUser } from '../data';

const menus = [
  { to: '/register', label: 'Register', icon: <PersonAddIcon fontSize="small" /> },
  { to: '/doctors', label: 'Doctor List', icon: <ListAltIcon fontSize="small" /> },
];

export default function Header({ onLogout }) {
  const [userOpen, setUserOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const userRef = useRef(null);

  useEffect(() => {
    const close = (e) => {
      if (userRef.current && !userRef.current.contains(e.target)) setUserOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  return (
    <header className="main-header">
      <nav className="navbar">
        <a href="#/" className="logo">
          <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="logo" />
          <span className="logo-text">
            <b>รพ.ธารใจ</b>
            <small>Tharn Jai Hospital</small>
          </span>
        </a>

        <button className="navbar-toggle" onClick={() => setNavOpen((v) => !v)} aria-label="toggle menu">
          <MenuIcon />
        </button>

        <ul className={`nav-menu ${navOpen ? 'open' : ''}`}>
          {menus.map((m) => (
            <li key={m.to}>
              <NavLink to={m.to} onClick={() => setNavOpen(false)}>
                {m.icon}
                <span>{m.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="navbar-custom-menu" ref={userRef}>
          <button className="user-toggle" onClick={() => setUserOpen((v) => !v)}>
            <Avatar size={28} className="user-image" />
            <span className="hidden-xs">{currentUser.name}</span>
            <ArrowDropDownIcon fontSize="small" />
          </button>

          {userOpen && (
            <div className="user-dropdown">
              <div className="user-header">
                <Avatar size={90} className="img-circle" />
                <p>
                  {currentUser.name}
                  <small>{currentUser.position}</small>
                </p>
              </div>
              <div className="user-body">
                <div className="row-info">
                  <span>รหัสพนักงาน</span>
                  <b>{currentUser.employeeId}</b>
                </div>
                <div className="row-info">
                  <span>ตำแหน่ง</span>
                  <b>{currentUser.position}</b>
                </div>
              </div>
              <div className="user-footer">
                <Button variant="outlined" size="small" onClick={() => setUserOpen(false)}>
                  Profile
                </Button>
                <Button
                  variant="contained"
                  color="error"
                  size="small"
                  startIcon={<LogoutIcon fontSize="small" />}
                  onClick={onLogout}
                >
                  Logout
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
