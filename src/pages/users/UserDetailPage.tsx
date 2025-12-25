import { useParams, useNavigate, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { usersService } from "../../services/usersService";
import { useAuth } from "../../context/AuthContext";
import { Box, Typography, Card, CardContent, Chip, CircularProgress, Alert, Button, Divider } from '@mui/material';
import { ArrowRight, Mail, User, Shield, Calendar } from 'lucide-react';

const UserDetailPage = () => {
  const { state } = useAuth();
  const token = state.token!;
  const { userId } = useParams();
  const navigate = useNavigate();

  const id = Number(userId);
  const enabled = !isNaN(id);

  const { data: user, isLoading, error } = useQuery({
    queryKey: ["user", id],
    queryFn: () => usersService.getUserById(token, id).then(res => res.data),
    enabled,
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

  if (!enabled) {
    return (
      <Alert severity="error" sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
        ID משתמש לא תקין
      </Alert>
    );
  }

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error || !user) {
    return (
      <Alert severity="error" sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
        שגיאה בטעינת המשתמש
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
            פרטי משתמש
          </Typography>
          <Button
            component={Link}
            to="/dashboard/admin/users"
            startIcon={<ArrowRight size={18} />}
            sx={{
              textTransform: 'none',
              fontWeight: 500,
              color: 'text.secondary',
              flexDirection: 'row-reverse'
            }}
          >
            חזרה לרשימת משתמשים
          </Button>
        </Box>
      </Box>

      <Card 
        elevation={0}
        sx={{ 
          maxWidth: 800,
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 2
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 4 }}>
            <Box 
              sx={{ 
                width: 80,
                height: 80,
                borderRadius: 2,
                bgcolor: 'primary.50',
                color: 'primary.main',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem',
                fontWeight: 700
              }}
            >
              {user.name?.charAt(0)?.toUpperCase()}
            </Box>
            <Box sx={{ flex: 1, textAlign: 'right' }}>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                {user.name}
              </Typography>
              <Chip 
                label={getRoleLabel(user.role)} 
                color={getRoleColor(user.role)}
                size="small"
                sx={{ fontWeight: 500 }}
              />
            </Box>
          </Box>

          <Divider sx={{ my: 3 }} />

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box 
                sx={{ 
                  width: 40,
                  height: 40,
                  borderRadius: 1.5,
                  bgcolor: 'grey.100',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'text.secondary'
                }}
              >
                <Mail size={20} />
              </Box>
              <Box sx={{ textAlign: 'right' }}>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                  אימייל
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  {user.email}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box 
                sx={{ 
                  width: 40,
                  height: 40,
                  borderRadius: 1.5,
                  bgcolor: 'grey.100',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'text.secondary'
                }}
              >
                <Shield size={20} />
              </Box>
              <Box sx={{ textAlign: 'right' }}>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                  תפקיד
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  {getRoleLabel(user.role)}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box 
                sx={{ 
                  width: 40,
                  height: 40,
                  borderRadius: 1.5,
                  bgcolor: 'grey.100',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'text.secondary'
                }}
              >
                <Calendar size={20} />
              </Box>
              <Box sx={{ textAlign: 'right' }}>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                  נוצר בתאריך
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  {new Date(user.created_at).toLocaleDateString('he-IL')}
                </Typography>
              </Box>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default UserDetailPage;