import React from 'react'
import { statusesService } from '../../services/statusesService'
import { useAuth } from '../../context/AuthContext'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useMutation } from '@tanstack/react-query'
import type { status } from '../../types/TicketsData';
import { Box, Typography, Card, CardContent, TextField, Button, Chip, Stack, CircularProgress, Alert } from '@mui/material';
import { Plus, CheckCircle } from 'lucide-react';

const AdminAddStatus = () => {
  const { state } = useAuth();
  const token = state.token!;
  const queryClient = useQueryClient();
  const [newStatusName, setNewStatusName] = useState("");

  const { data: statuses = [], isLoading, error } = useQuery({
    queryKey: ["statuses"],
    queryFn: () => statusesService.getStatuses(token).then(res => res.data),
  });

  const addStatusMutation = useMutation({
    mutationFn: (name: string) =>
      statusesService.createStatus(token, name),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["statuses"] });
      setNewStatusName("");
    },
  });

  const getStatusColor = (name: string) => {
    switch (name.toLowerCase()) {
      case 'closed':
      case 'סגור':
        return 'success';
      case 'open':
      case 'פתוח':
        return 'info';
      case 'in_progress':
      case 'in progress':
      case 'בטיפול':
        return 'warning';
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
        שגיאה בטעינת הסטטוסים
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
          ניהול סטטוסים
        </Typography>
        <Typography 
          variant="body1" 
          sx={{ 
            color: 'text.secondary',
            fontWeight: 400,
            textAlign: 'right'
          }}
        >
          הוסף וצפה בסטטוסים במערכת
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', md: 'row' } }}>
        {/* Add Status Card */}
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
                הוסף סטטוס חדש
              </Typography>
            </Box>

            <TextField
              fullWidth
              value={newStatusName}
              onChange={(e) => setNewStatusName(e.target.value)}
              placeholder="שם הסטטוס"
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
              onClick={() => addStatusMutation.mutate(newStatusName)}
              disabled={!newStatusName.trim() || addStatusMutation.isPending}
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
              {addStatusMutation.isPending ? 'מוסיף...' : 'הוסף סטטוס'}
            </Button>
          </CardContent>
        </Card>

        {/* Statuses List Card */}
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
                <CheckCircle size={24} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                סטטוסים קיימים ({statuses.length})
              </Typography>
            </Box>

            {statuses.length === 0 ? (
              <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center', py: 4 }}>
                אין סטטוסים במערכת
              </Typography>
            ) : (
              <Stack spacing={1.5}>
                {statuses.map((status: status) => (
                  <Box
                    key={status.id}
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
                      {status.name}
                    </Typography>
                    <Chip 
                      label={status.name} 
                      size="small"
                      color={getStatusColor(status.name)}
                      variant="outlined"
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

export default AdminAddStatus;