import React from 'react'
import { priorityService } from '../../services/priorityService'
import { useAuth } from '../../context/AuthContext'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useMutation } from '@tanstack/react-query'
import type { priority } from '../../types/TicketsData';
import { Box, Typography, Card, CardContent, TextField, Button, Chip, Stack, CircularProgress, Alert } from '@mui/material';
import { Plus, AlertCircle } from 'lucide-react';

const AdminAddPriority = () => {
  const { state } = useAuth();
  const token = state.token!;
  const queryClient = useQueryClient();
  const [newPriorityName, setNewPriorityName] = useState("");

  const { data: priorities = [], isLoading, error } = useQuery({
    queryKey: ["priorities"],
    queryFn: () => priorityService.getPriorities(token).then(res => res.data),
  });

  const addPriorityMutation = useMutation({
    mutationFn: (name: string) =>
      priorityService.createPriority(token, name),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["priorities"] });
      setNewPriorityName("");
    },
  });

  const getPriorityColor = (name: string) => {
    switch (name.toLowerCase()) {
      case 'high':
      case 'גבוה':
        return 'error';
      case 'medium':
      case 'בינוני':
        return 'warning';
      case 'low':
      case 'נמוך':
        return 'success';
      default:
        return 'default';
    }
  };

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
        שגיאה בטעינת העדיפויות
      </Alert>
    );
  }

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
          ניהול עדיפויות
        </Typography>
        <Typography 
          variant="body1" 
          sx={{ 
            color: 'text.secondary',
            fontWeight: 400,
            textAlign: 'right'
          }}
        >
          הוסף וצפה בעדיפויות במערכת
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', md: 'row' } }}>
        {/* Add Priority Card */}
        <Card 
          elevation={0}
          sx={{ 
            flex: 1,
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 2,
            maxWidth: { md: 400 }
          }}
        >
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <Box 
                sx={{ 
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  bgcolor: 'primary.50',
                  color: 'primary.main',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Plus size={24} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                הוסף עדיפות חדשה
              </Typography>
            </Box>

            <TextField
              fullWidth
              value={newPriorityName}
              onChange={(e) => setNewPriorityName(e.target.value)}
              placeholder="שם העדיפות"
              variant="outlined"
              sx={{
                mb: 2,
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  bgcolor: 'white'
                }
              }}
            />

            <Button
              fullWidth
              variant="contained"
              startIcon={<Plus size={18} />}
              onClick={() => addPriorityMutation.mutate(newPriorityName)}
              disabled={!newPriorityName.trim() || addPriorityMutation.isPending}
              sx={{
                py: 1.5,
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                boxShadow: 'none',
                flexDirection: 'row-reverse',
                '&:hover': {
                  boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)'
                }
              }}
            >
              {addPriorityMutation.isPending ? 'מוסיף...' : 'הוסף עדיפות'}
            </Button>
          </CardContent>
        </Card>

        {/* Priorities List Card */}
        <Card 
          elevation={0}
          sx={{ 
            flex: 1,
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 2
          }}
        >
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <Box 
                sx={{ 
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  bgcolor: 'grey.100',
                  color: 'text.secondary',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <AlertCircle size={24} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                עדיפויות קיימות ({priorities.length})
              </Typography>
            </Box>

            {priorities.length === 0 ? (
              <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center', py: 4 }}>
                אין עדיפויות במערכת
              </Typography>
            ) : (
              <Stack spacing={1.5}>
                {priorities.map((priority: priority) => (
                  <Box
                    key={priority.id}
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      border: '1px solid',
                      borderColor: 'divider',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      bgcolor: 'white',
                      transition: 'all 0.2s',
                      '&:hover': {
                        bgcolor: 'grey.50'
                      }
                    }}
                  >
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                      {priority.name}
                    </Typography>
                    <Chip 
                      label={priority.name} 
                      size="small"
                      color={getPriorityColor(priority.name)}
                      sx={{ fontWeight: 500 }}
                    />
                  </Box>
                ))}
              </Stack>
            )}
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default AdminAddPriority;