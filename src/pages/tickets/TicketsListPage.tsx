import React from 'react'
import { ticketsService } from '../../services/ticketsService'
import { usersService } from '../../services/usersService'
import { useAuth } from '../../context/AuthContext'
import { useQuery } from '@tanstack/react-query'
import type { Ticket } from '../../types/TicketsData'
import { useNavigate, Link } from 'react-router-dom'
import { Box, Typography, Card, CardContent, Button, CircularProgress, Alert, Stack, Avatar, Divider } from '@mui/material'
import { Eye, Plus, Calendar, Clock, AlertCircle } from 'lucide-react'

const TicketsListPage = () => {
  const { state } = useAuth();
  const token = state.token!;
  const navigate = useNavigate();

  const { data: tickets, isLoading, error } = useQuery({
    queryKey: ["tickets"],
    queryFn: () =>
      ticketsService.getAllTickets(token).then((res) => res.data),
  });

  const { data: users = [], isLoading: isLoadingUsers } = useQuery({
    queryKey: ["users"],
    queryFn: () => usersService.getAll(token).then(res => res.data),
  });

  const getUserName = (userId: number) => {
    const user = users.find(u => u.id === userId);
    return user?.name || `משתמש #${userId}`;
  };

  const getPriorityStyle = (priority: string) => {
    switch (priority?.toLowerCase()) {
      case 'high':
      case 'גבוה':
        return { bg: '#fef2f2', text: '#dc2626', border: '#fca5a5', icon: '🔴' };
      case 'medium':
      case 'בינוני':
        return { bg: '#fffbeb', text: '#f59e0b', border: '#fcd34d', icon: '🟡' };
      case 'low':
      case 'נמוך':
        return { bg: '#ecfdf5', text: '#059669', border: '#6ee7b7', icon: '🟢' };
      default:
        return { bg: '#f3f4f6', text: '#6b7280', border: '#d1d5db', icon: '⚪' };
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'closed':
      case 'סגור':
        return { bg: '#ecfdf5', text: '#059669', border: '#6ee7b7', icon: '✓' };
      case 'open':
      case 'פתוח':
        return { bg: '#eff6ff', text: '#2563eb', border: '#93c5fd', icon: '●' };
      case 'in_progress':
      case 'in progress':
      case 'בטיפול':
        return { bg: '#fffbeb', text: '#f59e0b', border: '#fcd34d', icon: '⟳' };
      default:
        return { bg: '#f3f4f6', text: '#6b7280', border: '#d1d5db', icon: '○' };
    }
  };

  if (isLoading || isLoadingUsers) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
        שגיאה בטעינת הטיקטים
      </Alert>
    );
  }

  if (!tickets || tickets.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 10 }}>
        <Box
          sx={{
            width: 120,
            height: 120,
            borderRadius: 3,
            background: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mx: 'auto',
            mb: 3
          }}
        >
          <AlertCircle size={48} color="#9ca3af" />
        </Box>
        <Typography variant="h6" sx={{ color: 'text.secondary', mb: 3 }}>
          אין פניות להצגה
        </Typography>
        <Button
          component={Link}
          to="/tickets/create"
          variant="contained"
          startIcon={<Plus size={18} />}
          sx={{
            textTransform: 'none',
            fontWeight: 600,
            py: 1.5,
            px: 4,
            borderRadius: 2,
            bgcolor: '#1976d2',
            boxShadow: '0 4px 14px rgba(107, 114, 128, 0.4)',
            flexDirection: 'row-reverse',
            '&:hover': {
              bgcolor: 'white',
              boxShadow: '0 6px 20px rgba(107, 114, 128, 0.5)',
              color: '#1976d2',
            }
          }}
        >
          צור פניה ראשונה
        </Button>
      </Box>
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
            רשימת פניות
          </Typography>
          <Typography 
            variant="body1" 
            sx={{ 
              color: 'text.secondary',
              fontWeight: 400,
              textAlign: 'right'
            }}
          >
            {tickets.length} פניות במערכת
          </Typography>
        </Box>

        {state.user?.role === 'customer' && (
          <Button
            component={Link}
            to="/tickets/create"
            variant="contained"
            startIcon={<Plus size={18} />}
            sx={{
              textTransform: 'none',
              fontWeight: 600,
              py: 1.5,
              px: 3,
              borderRadius: 2,
              bgcolor: '#1976d2',
              boxShadow: '0 4px 14px rgba(107, 114, 128, 0.4)',
              flexDirection: 'row-reverse',
              '&:hover': {
                bgcolor: '#1976d2',
                boxShadow: '0 6px 20px rgba(107, 114, 128, 0.5)',
                transform: 'translateY(-2px)'
              },
              transition: 'all 0.3s ease'
            }}
          >
            פניה חדשה
          </Button>
        )}
      </Box>

      <Stack spacing={2.5}>
        {tickets.map((ticket: Ticket) => {
          const priorityStyle = getPriorityStyle(ticket.priority_name);
          const statusStyle = getStatusStyle(ticket.status_name);
          const authorName = getUserName(ticket.created_by);

          return (
            <Card 
              key={ticket.id}
              elevation={0}
              sx={{ 
                border: '1px solid #e5e7eb',
                borderRadius: 2,
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                '&:hover': {
                  boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
                  transform: 'translateY(-4px)',
                  borderColor: '#d1d5db',
                  '& .view-btn': {
                    bgcolor: '#1976d2',
                    color: 'white',
                    borderColor: '#6b7280'
                  }
                }
              }}
              onClick={() => navigate(`/tickets/${ticket.id}`)}
            >
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 3 }}>
                  <Box sx={{ flex: 1 }}>
                    {/* Title and Badges */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2, flexWrap: 'wrap' }}>
                      <Typography 
                        variant="h6" 
                        sx={{ 
                          fontWeight: 700,
                          color: '#1f2937',
                          fontSize: '1.1rem'
                        }}
                      >
                        {ticket.subject}
                      </Typography>
                      
                      <Box 
                        sx={{ 
                          px: 1.5,
                          py: 0.5,
                          borderRadius: 1.5,
                          bgcolor: statusStyle.bg,
                          border: `1.5px solid ${statusStyle.border}`,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 0.5
                        }}
                      >
                        <Typography variant="caption" sx={{ fontSize: '0.85rem' }}>
                          {statusStyle.icon}
                        </Typography>
                        <Typography 
                          variant="caption" 
                          sx={{ 
                            color: statusStyle.text,
                            fontWeight: 700,
                            fontSize: '0.8rem'
                          }}
                        >
                          {ticket.status_name}
                        </Typography>
                      </Box>

                      <Box 
                        sx={{ 
                          px: 1.5,
                          py: 0.5,
                          borderRadius: 1.5,
                          bgcolor: priorityStyle.bg,
                          border: `1.5px solid ${priorityStyle.border}`,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 0.5
                        }}
                      >
                        <Typography variant="caption" sx={{ fontSize: '0.85rem' }}>
                          {priorityStyle.icon}
                        </Typography>
                        <Typography 
                          variant="caption" 
                          sx={{ 
                            color: priorityStyle.text,
                            fontWeight: 700,
                            fontSize: '0.8rem'
                          }}
                        >
                          {ticket.priority_name}
                        </Typography>
                      </Box>
                    </Box>

                    {/* Description */}
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        color: '#6b7280',
                        mb: 2.5,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        textAlign: 'right',
                        lineHeight: 1.6
                      }}
                    >
                      {ticket.description}
                    </Typography>

                    <Divider sx={{ mb: 2, borderColor: '#f3f4f6' }} />

                    {/* Meta Info */}
                    <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box 
                          sx={{ 
                            width: 28,
                            height: 28,
                            borderRadius: 1.5,
                            bgcolor: '#eff6ff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                        >
                          <Calendar size={14} color="#2563eb" />
                        </Box>
                        <Typography variant="caption" sx={{ color: '#6b7280', fontWeight: 500, fontSize: '0.8rem' }}>
                          {new Date(ticket.created_at).toLocaleDateString('he-IL')}
                        </Typography>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box 
                          sx={{ 
                            width: 28,
                            height: 28,
                            borderRadius: 1.5,
                            bgcolor: '#fef3c7',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                        >
                          <Clock size={14} color="#f59e0b" />
                        </Box>
                        <Typography variant="caption" sx={{ color: '#6b7280', fontWeight: 500, fontSize: '0.8rem' }}>
                          {new Date(ticket.created_at).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })}
                        </Typography>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Avatar 
                          sx={{ 
                            width: 28,
                            height: 28,
                            bgcolor: '#f3e5f5',
                            color: '#7c3aed',
                            fontSize: '0.7rem',
                            fontWeight: 700
                          }}
                        >
                          {authorName.charAt(0).toUpperCase()}
                        </Avatar>
                        <Typography variant="caption" sx={{ color: '#6b7280', fontWeight: 500, fontSize: '0.8rem' }}>
                          {authorName}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                  {/* View Button */}
                  <Button
                    className="view-btn"
                    variant="outlined"
                    startIcon={<Eye size={16} />}
                    sx={{
                      textTransform: 'none',
                      fontWeight: 600,
                      borderRadius: 2,
                      px: 2,
                      py: 1,
                      borderColor: '#e5e7eb',
                      color: '#1976d2',
                      minWidth: '90px',
                      transition: 'all 0.3s ease',
                      fontSize: '0.875rem',
                      borderWidth: '1.5px',
                      flexDirection: 'row-reverse',
                      gap: 1,
                      '&:hover': {
                        borderColor: '#6b7280',
                        borderWidth: '1.5px'
                      }
                    }}
                  >
                    צפה
                  </Button>
                </Box>
              </CardContent>
            </Card>
          );
        })}
      </Stack>
    </Box>
  )
}

export default TicketsListPage