import React from 'react'
import { Box } from '@mui/material'
import Header from './Header'   
import { Outlet } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import AdminSidebar from '../adminSettings/AdminSidebar'

const Layout = () => {
  const { state } = useAuth();
  const role = state.user?.role;

  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      minHeight: '100vh', 
      height: '100vh',
      bgcolor: '#fafafa',
      width: '100%',
      overflow: 'hidden',
      position: 'relative',
      direction: 'rtl'
    }}>
      <Header />

      <Box sx={{ 
        display: 'flex', 
        flex: 1,
        width: '100%',
        overflow: 'hidden',
        position: 'relative'
      }}>
        {role === "admin" && <AdminSidebar />}

        <Box 
          component="main" 
          sx={{ 
            flex: 1,
            p: 4,
            boxSizing: 'border-box',
            overflowY: 'auto',
            overflowX: 'hidden',
            marginRight: role === "admin" ? '260px' : 0,
            height: '100%'
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default Layout