import React from 'react'
import { ticketsService } from '../../services/ticketsService'
import { useAuth } from '../../context/AuthContext'
import type { TicketCreate } from '../../types/TicketsData';
import { useForm } from 'react-hook-form'
import { useNavigate } from "react-router-dom";
import { Box, Typography, TextField, Button, Card, CardContent, Alert } from '@mui/material';
import { Send, ArrowRight } from 'lucide-react';

const CreateTicketPage = () => {
  const { state } = useAuth();
  const token = state.token!;
  const navigate = useNavigate();

  const { handleSubmit, register, formState: { errors } } = useForm<TicketCreate>()

  const onSubmit = async (data: TicketCreate) => {
    try {
      const res = await ticketsService.createTicket(token, data);
      navigate("/tickets/" + res.data.id);
    }
    catch (error) {
      console.error("created failed", error);
    };
  }

  return (
    <Box sx={{ width: '100%', maxWidth: '100%' }}>
      <Box sx={{ mb: 4 }}>
        <Typography 
          variant="h4" 
          sx={{ 
            fontWeight: 700,
            color: 'text.primary',
            mb: 1,
            letterSpacing: '-0.02em'
          }}
        >
          פתיחת פניה חדשה
        </Typography>
        <Typography 
          variant="body1" 
          sx={{ 
            color: 'text.secondary',
            fontWeight: 400
          }}
        >
          מלא את הפרטים למטה ונחזור אליך בהקדם
        </Typography>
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
          <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 3
            }}
          >
            <Box>
              <Typography 
                variant="body2" 
                sx={{ 
                  fontWeight: 600,
                  color: 'text.primary',
                  mb: 1
                }}
              >
                נושא הפניה
              </Typography>
              <TextField
                fullWidth
                placeholder='לדוגמה: בעיה בחיבור למערכת'
                variant="outlined"
                error={!!errors.subject}
                helperText={errors.subject?.message}
                {...register("subject", { required: "חובה להזין נושא" })}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    bgcolor: 'white'
                  }
                }}
              />
            </Box>

            <Box>
              <Typography 
                variant="body2" 
                sx={{ 
                  fontWeight: 600,
                  color: 'text.primary',
                  mb: 1
                }}
              >
                תיאור הבעיה
              </Typography>
              <TextField
                fullWidth
                multiline
                rows={6}
                placeholder='תאר את הבעיה בפרטים...'
                variant="outlined"
                error={!!errors.description}
                helperText={errors.description?.message}
                {...register("description", { required: "חובה להזין תיאור" })}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    bgcolor: 'white'
                  }
                }}
              />
            </Box>

            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-start' }}>
              <Button
                type="submit"
                variant="contained"
                startIcon={<Send size={18} />}
                sx={{
                  py: 1.5,
                  px: 4,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 600,
                  bgcolor: 'primary.main',
                  boxShadow: 'none',
                  '&:hover': {
                    bgcolor: 'primary.dark',
                    boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)'
                  }
                }}
              >
                שליחת פניה
              </Button>

              <Button
                variant="outlined"
                startIcon={<ArrowRight size={18} />}
                onClick={() => navigate(-1)}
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
  )
}

export default CreateTicketPage