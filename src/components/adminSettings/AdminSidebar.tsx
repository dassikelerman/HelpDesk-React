import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Box, List, ListItemButton, ListItemIcon, ListItemText, Typography, Divider } from '@mui/material'
import { Ticket, Settings, AlertCircle, Users, UserPlus, LayoutDashboard } from 'lucide-react'

const AdminSidebar = () => {
  const location = useLocation();

  const menuItems = [
    { to: '/dashboard/admin', icon: <LayoutDashboard size={20} />, label: 'דשבורד' },
    { to: '/tickets', icon: <Ticket size={20} />, label: 'לכל הטיקטים' },
    { to: '/dashboard/admin/users', icon: <Users size={20} />, label: 'רשימת משתמשים' },
    { to: '/dashboard/admin/users/create', icon: <UserPlus size={20} />, label: 'יצירת משתמש' },
  ];

  const settingsItems = [
    { to: '/dashboard/admin/statuses', icon: <Settings size={20} />, label: 'ניהול סטטוסים' },
    { to: '/dashboard/admin/priorities', icon: <AlertCircle size={20} />, label: 'ניהול עדיפויות' },
  ];

  return (
    <Box
      component="aside"
      sx={{
        width: 260,
        bgcolor: 'white',
        borderLeft: '1px solid',
        borderColor: 'divider',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        top: 64,
        right: 0,
        height: 'calc(100vh - 64px)',
        overflowY: 'auto',
        zIndex: 1000
      }}
    >
      <Box sx={{ p: 3, pb: 2 }}>
        <Typography 
          variant="overline" 
          sx={{ 
            fontWeight: 700,
            color: 'text.secondary',
            letterSpacing: '0.05em',
            fontSize: '0.75rem'
          }}
        >
          ניהול מערכת
        </Typography>
      </Box>

      <List sx={{ px: 1.5, flex: 1 }}>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.to}
            component={Link}
            to={item.to}
            selected={location.pathname === item.to}
            sx={{
              borderRadius: 1.5,
              mb: 0.5,
              display: 'flex',
              flexDirection: 'row-reverse',
              gap: 1.5,
              '&.Mui-selected': {
                bgcolor: 'primary.50',
                color: 'primary.main',
                '&:hover': {
                  bgcolor: 'primary.100',
                }
              },
              '&:hover': {
                bgcolor: 'grey.50'
              }
            }}
          >
            <ListItemText 
              primary={item.label} 
              primaryTypographyProps={{
                fontSize: '0.875rem',
                fontWeight: 500,
                textAlign: 'right'
              }}
              sx={{ margin: 0 }}
            />
            <ListItemIcon sx={{ minWidth: 'auto', color: 'inherit', justifyContent: 'flex-end' }}>
              {item.icon}
            </ListItemIcon>
          </ListItemButton>
        ))}

        <Divider sx={{ my: 2 }} />

        <Typography 
          variant="caption" 
          sx={{ 
            px: 2,
            py: 1,
            display: 'block',
            color: 'text.secondary',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            fontSize: '0.7rem',
            textAlign: 'right'
          }}
        >
          הגדרות
        </Typography>

        {settingsItems.map((item) => (
          <ListItemButton
            key={item.to}
            component={Link}
            to={item.to}
            selected={location.pathname === item.to}
            sx={{
              borderRadius: 1.5,
              mb: 0.5,
              display: 'flex',
              flexDirection: 'row-reverse',
              gap: 1.5,
              '&.Mui-selected': {
                bgcolor: 'primary.50',
                color: 'primary.main',
                '&:hover': {
                  bgcolor: 'primary.100',
                }
              },
              '&:hover': {
                bgcolor: 'grey.50'
              }
            }}
          >
            <ListItemText 
              primary={item.label}
              primaryTypographyProps={{
                fontSize: '0.875rem',
                fontWeight: 500,
                textAlign: 'right'
              }}
              sx={{ margin: 0 }}
            />
            <ListItemIcon sx={{ minWidth: 'auto', color: 'inherit', justifyContent: 'flex-end' }}>
              {item.icon}
            </ListItemIcon>
          </ListItemButton>
        ))}
      </List>
    </Box>
  )
}

export default AdminSidebar