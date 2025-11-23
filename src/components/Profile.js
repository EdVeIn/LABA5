import React, { useContext, useState } from 'react';
import { AuthContext } from '../AuthProvider';
import Box from "@mui/material/Box";

export default function Profile() {
  const {user, logout} = useContext(AuthContext);

  return (
    <Box component="section" sx={{width:75, height:45, p: 2, border: '1px dashed grey' , backgroundColor: '#f1ffff'}}>
      <div style={{ position: 'sticky', top: 10, right: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 12, color: '#666' }}>Профиль</div>
          <div style={{ fontWeight: 'bold', color: 'black' }}>{user?.name || user?.login}</div>
          <div>
          <button type="button" onClick={logout}>Выйти</button>
          </div>
        </div>
      </div>
    </Box>
  );
}