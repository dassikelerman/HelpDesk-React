import React from 'react'
import { useForm } from 'react-hook-form'
import type { AuthFormInputs } from '../../types/AuthData'
import { Box, TextField, Button, Typography, Alert } from '@mui/material'
import { Mail, Lock, User } from 'lucide-react'

type AuthMode = "login" | "register"; 

interface AuthFormProps {
  mode: AuthMode;
  sendData: (data: AuthFormInputs) => void;
} 

const AuthForm = ({ mode, sendData }: AuthFormProps) => {
  const { register, handleSubmit, formState: { errors } } = useForm<AuthFormInputs>()

  const onSubmit = (data: AuthFormInputs) => {
    sendData(data);
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
        width: '100%'
      }}
    >
      {mode === "register" && (
        <TextField
          fullWidth
          placeholder="שם מלא"
          variant="outlined"
          error={!!errors.name}
          helperText={errors.name ? "שדה חובה" : ""}
          {...register("name", { required: true })}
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
      )}

      <TextField
        fullWidth
        type="email"
        placeholder="אימייל"
        variant="outlined"
        error={!!errors.email}
        helperText={errors.email ? "שדה חובה" : ""}
        {...register("email", { required: true })}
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

      <TextField
        fullWidth
        type="password"
        placeholder="סיסמה"
        variant="outlined"
        error={!!errors.password}
        helperText={errors.password ? "שדה חובה" : ""}
        {...register("password", { required: true })}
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

      <Button
        type="submit"
        variant="contained"
        fullWidth
        sx={{
          py: 1.5,
          borderRadius: 2,
          textTransform: 'none',
          fontWeight: 600,
          fontSize: '1rem',
          bgcolor: 'primary.main',
          boxShadow: 'none',
          '&:hover': {
            bgcolor: 'primary.dark',
            boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)'
          }
        }}
      >
        {mode === "login" ? "התחברות" : "הרשמה"}
      </Button>
    </Box>
  )
}

export default AuthForm