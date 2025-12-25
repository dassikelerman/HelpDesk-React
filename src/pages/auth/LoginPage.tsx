import AuthForm from '../../components/authForm/AuthForm';
import type { AuthFormInputs } from '../../types/AuthData';
import { authService } from '../../services/authService';
import { Link, useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';
import { useAuth } from '../../context/AuthContext';
import { Box, Typography, Card, CardContent, Button } from '@mui/material';
import { LogIn } from 'lucide-react';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data: AuthFormInputs) => {
    try {
      const res = await authService.login(data);
      login(res.data.token, res.data.user);
      
      await Swal.fire({
        icon: "success",
        title: "התחברת בהצלחה!",
        text: `ברוך הבא, ${res.data.user.name}`,
        timer: 2000,
        showConfirmButton: false,
        background: '#fff',
        iconColor: '#2e7d32',
        color: '#1f2937',
      });

      if (res.data.user.role === "admin") navigate("/dashboard/admin");
      if (res.data.user.role === "agent") navigate("/dashboard/agent");
      if (res.data.user.role === "customer") navigate("/dashboard/customer");
    } catch (error) {
      console.error("Login failed", error);
      Swal.fire({
        icon: "error",
        title: "התחברות נכשלה",
        text: "אימייל או סיסמה שגויים",
        confirmButtonText: "נסה שוב",
        confirmButtonColor: '#2563eb',
        background: '#fff',
        iconColor: '#dc2626',
        color: '#1f2937',
      });
    }
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100vw',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #eff6ff 0%, #f3e5f5 100%)',
        overflow: 'hidden',
        m: 0,
        p: 0
      }}
    >
      <Card
        elevation={0}
        sx={{
          maxWidth: 440,
          width: '100%',
          mx: 2,
          border: 'none',
          borderRadius: 3,
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.12)',
          bgcolor: 'white'
        }}
      >
        <CardContent sx={{ p: 5 }}>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Box
              sx={{
                width: 64,
                height: 64,
                borderRadius: 2,
                background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 3,
                boxShadow: '0 8px 16px rgba(37, 99, 235, 0.3)'
              }}
            >
              <LogIn size={32} />
            </Box>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                color: '#1f2937',
                mb: 1,
                letterSpacing: '-0.02em'
              }}
            >
              התחברות
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: '#6b7280',
                fontWeight: 400
              }}
            >
              ברוך הבא חזרה למערכת Support Desk
            </Typography>
          </Box>

          <AuthForm mode="login" sendData={onSubmit} />

          <Box sx={{ mt: 4, textAlign: 'center' }}>
            <Typography variant="body2" sx={{ color: '#6b7280', mb: 1 }}>
              משתמש חדש?
            </Typography>
            <Button
              component={Link}
              to="/register"
              variant="text"
              sx={{
                textTransform: 'none',
                fontWeight: 600,
                color: '#2563eb'
              }}
            >
              הרשמה
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default LoginPage;