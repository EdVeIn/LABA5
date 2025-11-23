import React, { useContext, useState } from 'react';
import { AuthContext } from '../AuthProvider'
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { useTheme } from '../theme/ThemeContext';
import Profile from './Profile';

export default function Header({ title = "Лабораторные работы" }) {
  
  const { theme, toggleTheme } = useTheme();
  const [show, setShow] = useState(true);

  return (
    <div className={`app ${theme}`}>
      <AppBar position="fixed" color="primary" enableColorOnDark sx={{height: 75}}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, top: 25, left: 750 }} align="center">
            {title}
          </Typography>
          
          <button onClick={toggleTheme} style={{ position: 'fixed', top: 10, left: 250, display: 'flex', alignItems: 'center', gap: 8 }}>
            Сменить тему: {theme === 'light' ? 'День' : 'Ночь'}
          </button>

          <div>
            <button onClick={() => setShow((v) => !v)} style={{ position: 'fixed', top: 20, right: 200, display: 'flex', alignItems: 'center', gap: 8 }}>
              {show ? 'Скрыть' : 'Показать'} профиль
            </button>
            {show && <Profile />}
          </div>

          {/* <div style={{ position: 'fixed', top: 10, right: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontWeight: 'bold' }}>{user?.name || user?.login}</div>
              <div style={{ fontSize: 12, color: '#666' }}>Профиль</div>
            </div>
            <button type="button" onClick={logout}>Выйти</button>
          </div> */}

        </Toolbar>
      </AppBar>
    </div>
  );
}