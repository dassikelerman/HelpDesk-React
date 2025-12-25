import React from 'react'
import type { User } from '../../types/AuthData'
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { usersService } from '../../services/usersService';
import { useNavigate, Link } from 'react-router-dom';
import { Box, Typography, Card, CardContent, Chip, Button, CircularProgress, Alert, Grid, Avatar } from '@mui/material';
import { Eye, Plus, Mail, Shield } from 'lucide-react';

const UsersListPage = () => {
  const { state } = useAuth();
  const id = state.user?.id;
  const token = state.token!;
  const navigate = useNavigate();

  const {
    data: Users = [],
    isLoading: userLoading,
    error: userError,
  } = useQuery({
    queryKey: ["user"],
    queryFn: () =>
      usersService.getAll(token).then((res) => res.data),
    enabled: !!id && !!token,
  });

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'error';
      case 'agent': return 'warning';
      case 'customer': return 'success';
      default: return 'default';
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'admin': return 'מנהל';
      case 'agent': return 'נציג';
      case 'customer': return 'לקוח';
      default: return role;
    }
  };

  if (userLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (userError) {
    return (
      <Alert severity="error" sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
        שגיאה בטעינת המשתמשים
      </Alert>
    );
  }

  return (
    <Box sx={{ width: '100%', maxWidth: '100%', direction: 'rtl' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography 
            variant="h4" 
            sx={{ 
              fontWeight: 700,
              color: 'text.primary',
              mb: 1,
              letterSpacing: '-0.02em',
              textAlign: 'right'
            }}
          >
            רשימת משתמשים
          </Typography>
          <Typography 
            variant="body1" 
            sx={{ 
              color: 'text.secondary',
              fontWeight: 400,
              textAlign: 'right'
            }}
          >
            {Users.length} משתמשים במערכת
          </Typography>
        </Box>

        <Button
          component={Link}
          to="/dashboard/admin/users/create"
          variant="contained"
          startIcon={<Plus size={18} />}
          sx={{
            textTransform: 'none',
            fontWeight: 600,
            py: 1.5,
            px: 3,
            borderRadius: 2,
            boxShadow: 'none',
            flexDirection: 'row-reverse',
            '&:hover': {
              boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)'
            }
          }}
        >
          משתמש חדש
        </Button>
      </Box>

      <Grid container spacing={3}>
        {Users.map((user: User) => (
          <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={user.id}>
            <Card 
              elevation={0}
              sx={{ 
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
                height: '100%',
                transition: 'all 0.2s',
                '&:hover': {
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  transform: 'translateY(-2px)'
                }
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', mb: 3 }}>
                  <Avatar 
                    sx={{ 
                      width: 64,
                      height: 64,
                      bgcolor: 'primary.main',
                      fontSize: '1.5rem',
                      fontWeight: 700,
                      mb: 2
                    }}
                  >
                    {user.name?.charAt(0)?.toUpperCase()}
                  </Avatar>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                    {user.name}
                  </Typography>
                  <Chip 
                    label={getRoleLabel(user.role)} 
                    color={getRoleColor(user.role)}
                    size="small"
                    sx={{ fontWeight: 500, fontSize: '0.75rem' }}
                  />
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3, justifyContent: 'center' }}>
                  <Mail size={16} color="#666" />
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {user.email}
                  </Typography>
                </Box>

                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<Eye size={16} />}
                  onClick={() => navigate(`/dashboard/admin/users/${user.id}`)}
                  sx={{
                    textTransform: 'none',
                    fontWeight: 600,
                    borderRadius: 1.5,
                    py: 1,
                    borderColor: 'divider',
                    color: 'text.secondary',
                    flexDirection: 'row-reverse',
                    '&:hover': {
                      borderColor: 'primary.main',
                      color: 'primary.main',
                      bgcolor: 'primary.50'
                    }
                  }}
                >
                  צפה בפרטים
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}

export default UsersListPage