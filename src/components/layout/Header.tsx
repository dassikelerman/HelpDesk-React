import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { AppBar, Toolbar, Box, Typography, Button, Avatar } from '@mui/material';
import { LogOut, LayoutDashboard } from 'lucide-react';
import Swal from 'sweetalert2';

const Header = () => {
  const { state, logout } = useAuth();
  const user = state.user;
  const navigate = useNavigate();

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: 'התנתקות',
      text: 'האם אתה בטוח שברצונך להתנתק?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'כן, התנתק',
      cancelButtonText: 'ביטול',
      confirmButtonColor: '#2e7d32',
      cancelButtonColor: '#1976d2',
      background: '#fff',
      color: '#1f2937',
    });

    if (result.isConfirmed) {
      logout();
      await Swal.fire({
        icon: "success",
        title: "התנתקת בהצלחה!",
        timer: 1500,
        showConfirmButton: false,
        background: '#fff',
        iconColor: '#2e7d32',
        color: '#1f2937',
      });
      navigate("/login");
    }
  };

  if (!user) return null;

  return (
    <AppBar 
      position="static" 
      elevation={0}
      sx={{ 
        bgcolor: 'white', 
        borderBottom: '1px solid',
        borderColor: 'divider',
        zIndex: 1100
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', py: 1, px: 4, minHeight: '64px !important', direction: 'rtl' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Button
            onClick={handleLogout}
            startIcon={<LogOut size={18} />}
            variant="outlined"
            sx={{ 
              textTransform: 'none',
              borderColor: 'divider',
              color: 'text.secondary',
              fontWeight: 500,
              flexDirection: 'row-reverse',
              transition: 'all 0.2s ease',
              '&:hover': {
                borderColor: 'error.main',
                color: 'error.main',
                bgcolor: '#fef2f2'
              }
            }}
          >
            התנתק
          </Button>

          <Button
            component={Link}
            to={`/dashboard/${user.role}`}
            startIcon={<LayoutDashboard size={18} />}
            sx={{ 
              textTransform: 'none',
              color: 'text.secondary',
              fontWeight: 500,
              display: { xs: 'none', md: 'flex' },
              flexDirection: 'row-reverse',
              transition: 'all 0.2s ease',
              '&:hover': {
                color: 'primary.main',
                bgcolor: '#eff6ff'
              }
            }}
          >
            דשבורד
          </Button>

          <Typography 
            variant="body2" 
            sx={{ 
              color: 'text.primary',
              fontWeight: 500,
              display: { xs: 'none', sm: 'block' }
            }}
          >
            {user.name}
          </Typography>
          
          <Avatar 
            sx={{ 
              width: 36, 
              height: 36, 
              bgcolor: 'primary.main',
              fontSize: '0.875rem',
              fontWeight: 600
            }}
          >
            {user.name?.charAt(0)?.toUpperCase()}
          </Avatar>
        </Box>

        <Typography 
          variant="h6" 
          sx={{ 
            fontWeight: 700,
            color: 'primary.main',
            letterSpacing: '-0.02em'
          }}
        >
          Support Desk
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default Header;