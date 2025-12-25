import AuthForm from '../../components/authForm/AuthForm';
import type { AuthFormInputs } from '../../types/AuthData';
import { authService } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';
import { Link, useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';
import { Box, Typography, Card, CardContent, Button } from '@mui/material';
import { UserPlus } from 'lucide-react';

const RegisterPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data: AuthFormInputs) => {
    try {
      const res = await authService.register(data);
      login(res.data.token, res.data.user);
      
      await Swal.fire({
        icon: "success",
        title: "נרשמת בהצלחה!",
        text: "החשבון שלך נוצר בהצלחה",
        timer: 2000,
        showConfirmButton: false,
        background: '#fff',
        iconColor: '#2e7d32',
        color: '#1f2937',
      });

      navigate("/login");
    } catch (error) {
      console.error("Register failed", error);
      Swal.fire({
        icon: "error",
        title: "ההרשמה נכשלה",
        text: "אנא נסי שוב מאוחר יותר",
        confirmButtonText: "אישור",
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
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 3,
                boxShadow: '0 8px 16px rgba(16, 185, 129, 0.3)'
              }}
            >
              <UserPlus size={32} />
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
              הרשמה
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: '#6b7280',
                fontWeight: 400
              }}
            >
              צרי חשבון חדש במערכת Support Desk
            </Typography>
          </Box>

          <AuthForm mode="register" sendData={onSubmit} />

          <Box sx={{ mt: 4, textAlign: 'center' }}>
            <Typography variant="body2" sx={{ color: '#6b7280', mb: 1 }}>
              כבר רשומה?
            </Typography>
            <Button
              component={Link}
              to="/login"
              variant="text"
              sx={{
                textTransform: 'none',
                fontWeight: 600,
                color: '#2563eb'
              }}
            >
              התחברות
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default RegisterPage;