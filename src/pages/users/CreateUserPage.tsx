import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { usersService } from "../../services/usersService";
import type { CreateUser } from "../../types/AuthData";
import { Box, Typography, TextField, Button, Card, CardContent, FormControl, InputLabel, Select, MenuItem, FormHelperText } from '@mui/material';
import { UserPlus, Mail, Lock, User, Shield } from 'lucide-react';

const CreateUserPage = () => {
  const { state } = useAuth();
  const token = state.token!;
  const navigate = useNavigate();

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<CreateUser>();

  const onSubmit = async (data: CreateUser) => {
    try {
      const res = await usersService.createUser(token, data);
      navigate(`/dashboard/admin/users/${res.data.id}`);
    } catch (error) {
      console.error("Create user failed", error);
    }
  };

  return (
    <Box sx={{ width: '100%', maxWidth: '100%', direction: 'rtl' }}>
      <Box sx={{ mb: 4 }}>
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
          יצירת משתמש חדש
        </Typography>
        <Typography 
          variant="body1" 
          sx={{ 
            color: 'text.secondary',
            fontWeight: 400,
            textAlign: 'right'
          }}
        >
          הוסף משתמש חדש למערכת
        </Typography>
      </Box>

      <Card 
        elevation={0}
        sx={{ 
          maxWidth: 600,
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 2
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 3
            }}
          >
            {/* NAME */}
            <Box>
              <Typography 
                variant="body2" 
                sx={{ 
                  fontWeight: 600,
                  color: 'text.primary',
                  mb: 1,
                  textAlign: 'right'
                }}
              >
                שם מלא
              </Typography>
              <TextField
                fullWidth
                placeholder='שם המשתמש'
                variant="outlined"
                error={!!errors.name}
                helperText={errors.name?.message}
                {...register("name", { required: "חובה להזין שם" })}
                InputProps={{
                  startAdornment: (
                    <Box sx={{ mr: 1, display: 'flex', color: 'text.secondary' }}>
                      <User size={20} />
                    </Box>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    bgcolor: 'white'
                  }
                }}
              />
            </Box>

            {/* EMAIL */}
            <Box>
              <Typography 
                variant="body2" 
                sx={{ 
                  fontWeight: 600,
                  color: 'text.primary',
                  mb: 1,
                  textAlign: 'right'
                }}
              >
                אימייל
              </Typography>
              <TextField
                fullWidth
                type="email"
                placeholder='example@email.com'
                variant="outlined"
                error={!!errors.email}
                helperText={errors.email?.message}
                {...register("email", { required: "חובה להזין אימייל" })}
                InputProps={{
                  startAdornment: (
                    <Box sx={{ mr: 1, display: 'flex', color: 'text.secondary' }}>
                      <Mail size={20} />
                    </Box>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    bgcolor: 'white'
                  }
                }}
              />
            </Box>

            {/* PASSWORD */}
            <Box>
              <Typography 
                variant="body2" 
                sx={{ 
                  fontWeight: 600,
                  color: 'text.primary',
                  mb: 1,
                  textAlign: 'right'
                }}
              >
                סיסמה
              </Typography>
              <TextField
                fullWidth
                type="password"
                placeholder='בחר סיסמה חזקה'
                variant="outlined"
                error={!!errors.password}
                helperText={errors.password?.message}
                {...register("password", { required: "חובה להזין סיסמה" })}
                InputProps={{
                  startAdornment: (
                    <Box sx={{ mr: 1, display: 'flex', color: 'text.secondary' }}>
                      <Lock size={20} />
                    </Box>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    bgcolor: 'white'
                  }
                }}
              />
            </Box>

            {/* ROLE */}
            <Box>
              <Typography 
                variant="body2" 
                sx={{ 
                  fontWeight: 600,
                  color: 'text.primary',
                  mb: 1,
                  textAlign: 'right'
                }}
              >
                תפקיד
              </Typography>
              <FormControl 
                fullWidth 
                error={!!errors.role}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    bgcolor: 'white'
                  }
                }}
              >
                <Select
                  defaultValue=""
                  {...register("role", { required: "חובה לבחור תפקיד" })}
                  startAdornment={
                    <Box sx={{ mr: 1, display: 'flex', color: 'text.secondary' }}>
                      <Shield size={20} />
                    </Box>
                  }
                >
                  <MenuItem value="">בחר תפקיד</MenuItem>
                  <MenuItem value="customer">לקוח</MenuItem>
                  <MenuItem value="agent">נציג</MenuItem>
                  <MenuItem value="admin">מנהל</MenuItem>
                </Select>
                {errors.role && (
                  <FormHelperText>{errors.role.message}</FormHelperText>
                )}
              </FormControl>
            </Box>

            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-start', mt: 2 }}>
              <Button
                type="submit"
                variant="contained"
                startIcon={<UserPlus size={18} />}
                sx={{
                  py: 1.5,
                  px: 4,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 600,
                  bgcolor: 'primary.main',
                  boxShadow: 'none',
                  flexDirection: 'row-reverse',
                  '&:hover': {
                    bgcolor: 'primary.dark',
                    boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)'
                  }
                }}
              >
                צור משתמש
              </Button>

              <Button
                variant="outlined"
                onClick={() => navigate('/dashboard/admin/users')}
                sx={{
                  py: 1.5,
                  px: 4,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 600,
                  borderColor: 'divider',
                  color: 'text.secondary',
                  '&:hover': {
                    borderColor: 'text.secondary',
                    bgcolor: 'grey.50'
                  }
                }}
              >
                ביטול
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default CreateUserPage;