import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ticketsService } from '../../services/ticketsService';
import { usersService } from '../../services/usersService';
import { useAuth } from '../../context/AuthContext';
import { useQuery } from '@tanstack/react-query';
import type { Ticket } from '../../types/TicketsData';
import { Box, Typography, Grid, Card, CardContent, CircularProgress, Alert, LinearProgress, Avatar, AvatarGroup, Button, Stack } from '@mui/material';
import { Ticket as TicketIcon, CheckCircle2, Users, Inbox, TrendingUp, AlertTriangle, Eye, Calendar, Clock } from 'lucide-react';

const AdminDashboard = () => {
  const { state } = useAuth();
  const token = state.token!;
  const navigate = useNavigate();

  const { data: tickets = [], isLoading, error } = useQuery({
    queryKey: ["admin-tickets"],
    queryFn: () => ticketsService.getAllTickets(token).then(res => res.data),
  });

  const { data: users = [], isLoading: isLoadingUsers, error: errorUsers } = useQuery({
    queryKey: ["users"],
    queryFn: () => usersService.getAll(token).then(res => res.data),
  });

  // פונקציה לקבלת שם משתמש לפי ID
  const getUserName = (userId: number) => {
    const user = users.find(u => u.id === userId);
    return user?.name || `משתמש #${userId}`;
  };

  const openTicketsCount = tickets.filter((t: Ticket) => t.status_name !== 'closed').length;
  const closedTicketsCount = tickets.length - openTicketsCount;
  const highPriorityCount = tickets.filter((t: Ticket) => t.priority_name === 'high' && t.status_name !== 'closed').length;
  const resolvedRate = tickets.length > 0 ? Math.round((closedTicketsCount / tickets.length) * 100) : 0;

  const recentTickets = [...tickets].sort((a, b) => 
    new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  ).slice(0, 5);

  const agents = users.filter(u => u.role === 'agent');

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

  if (error || errorUsers) {
    return (
      <Alert severity="error" sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
        שגיאה בטעינת הנתונים
      </Alert>
    );
  }

  const stats = [
    {
      title: 'פניות פתוחות',
      value: openTicketsCount,
      icon: <Inbox size={32} />,
      color: '#1976d2',
      bgcolor: '#e3f2fd',
      trend: '+12%'
    },
    {
      title: 'פניות סגורות',
      value: closedTicketsCount,
      icon: <CheckCircle2 size={32} />,
      color: '#2e7d32',
      bgcolor: '#e8f5e9',
      trend: '+8%'
    },
    {
      title: 'סה"כ פניות',
      value: tickets.length,
      icon: <TicketIcon size={32} />,
      color: '#ed6c02',
      bgcolor: '#fff3e0',
      trend: '+15%'
    },
    {
      title: 'משתמשים',
      value: users.length,
      icon: <Users size={32} />,
      color: '#9c27b0',
      bgcolor: '#f3e5f5',
      trend: '+3%'
    },
  ];

  return (
    <Box sx={{ width: '100%', maxWidth: '100%', direction: 'rtl' }}>
      <Box sx={{ mb: 5 }}>
        <Typography 
          variant="h4" 
          sx={{ 
            fontWeight: 700,
            color: 'text.primary',
            mb: 1,
            letterSpacing: '-0.02em'
          }}
        >
          ניהול מערכת הפניות
        </Typography>
        <Typography 
          variant="body1" 
          sx={{ 
            color: 'text.secondary',
            fontWeight: 400
          }}
        >
          סקירה כללית של המערכת
        </Typography>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
            <Card 
              elevation={0}
              sx={{ 
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
                height: '100%',
                transition: 'all 0.2s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.08)'
                }
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Box 
                    sx={{ 
                      width: 56,
                      height: 56,
                      borderRadius: 2,
                      bgcolor: stat.bgcolor,
                      color: stat.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {stat.icon}
                  </Box>
                  <Box
                    sx={{ 
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 1.5,
                      bgcolor: '#e8f5e9',
                      color: '#2e7d32',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5
                    }}
                  >
                    <TrendingUp size={14} />
                    <Typography variant="caption" sx={{ fontWeight: 600, fontSize: '0.75rem' }}>
                      {stat.trend}
                    </Typography>
                  </Box>
                </Box>
                <Typography 
                  variant="h3" 
                  sx={{ 
                    fontWeight: 700,
                    color: 'text.primary',
                    mb: 0.5,
                    lineHeight: 1
                  }}
                >
                  {stat.value}
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: 'text.secondary',
                    fontWeight: 500
                  }}
                >
                  {stat.title}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 4}}>
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Box 
                  sx={{ 
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    bgcolor: '#f3e5f5',
                    color: '#9c27b0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <TrendingUp size={24} />
                </Box>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
                    {resolvedRate}%
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    אחוז פתרון
                  </Typography>
                </Box>
              </Box>
              <LinearProgress 
                variant="determinate" 
                value={resolvedRate} 
                sx={{ 
                  height: 8, 
                  borderRadius: 4,
                  bgcolor: '#f3e5f5',
                  '& .MuiLinearProgress-bar': {
                    bgcolor: '#9c27b0',
                    borderRadius: 4
                  }
                }}
              />
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Box 
                  sx={{ 
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    bgcolor: '#ffebee',
                    color: '#d32f2f',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <AlertTriangle size={24} />
                </Box>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
                    {highPriorityCount}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    פניות דחופות
                  </Typography>
                </Box>
              </Box>
              {highPriorityCount > 0 && (
                <Typography variant="caption" sx={{ color: 'error.main', fontWeight: 500 }}>
                  דורש טיפול מיידי
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Box 
                  sx={{ 
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    bgcolor: '#e3f2fd',
                    color: '#1976d2',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Users size={24} />
                </Box>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
                    {agents.length}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    נציגים פעילים
                  </Typography>
                </Box>
              </Box>
              <AvatarGroup max={5} sx={{ justifyContent: 'flex-start' }}>
                {agents.slice(0, 5).map((agent, idx) => (
                  <Avatar 
                    key={idx}
                    sx={{ 
                      width: 32, 
                      height: 32,
                      bgcolor: 'primary.main',
                      fontSize: '0.75rem',
                      fontWeight: 600
                    }}
                  >
                    {agent.name?.charAt(0)?.toUpperCase()}
                  </Avatar>
                ))}
              </AvatarGroup>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12}}>
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                  פניות אחרונות
                </Typography>
                <Button
                  component={Link}
                  to="/tickets"
                  variant="text"
                  sx={{ textTransform: 'none', fontWeight: 500 }}
                >
                  צפה בהכל
                </Button>
              </Box>
              
              {recentTickets.length === 0 ? (
                <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center', py: 4 }}>
                  אין פניות עדיין
                </Typography>
              ) : (
                <Stack spacing={2}>
                  {recentTickets.map((ticket) => {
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
                            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                            transform: 'translateY(-2px)',
                            borderColor: '#d1d5db',
                            '& .view-btn': {
                              bgcolor: '#1976d2',
                              color: 'white',
                              borderColor: '#1976d2'
                            }
                          }
                        }}
                        onClick={() => navigate(`/tickets/${ticket.id}`)}
                      >
                        <CardContent sx={{ p: 2.5 }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 2 }}>
                            <Box sx={{ flex: 1 }}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5, flexWrap: 'wrap' }}>
                                <Typography 
                                  variant="body1" 
                                  sx={{ 
                                    fontWeight: 700,
                                    color: '#1f2937',
                                    fontSize: '1rem'
                                  }}
                                >
                                  {ticket.subject}
                                </Typography>
                                
                                <Box 
                                  sx={{ 
                                    px: 1.5,
                                    py: 0.25,
                                    borderRadius: 1.5,
                                    bgcolor: statusStyle.bg,
                                    border: `1.5px solid ${statusStyle.border}`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 0.5
                                  }}
                                >
                                  <Typography variant="caption" sx={{ fontSize: '0.75rem' }}>
                                    {statusStyle.icon}
                                  </Typography>
                                  <Typography 
                                    variant="caption" 
                                    sx={{ 
                                      color: statusStyle.text,
                                      fontWeight: 700,
                                      fontSize: '0.7rem'
                                    }}
                                  >
                                    {ticket.status_name}
                                  </Typography>
                                </Box>

                                <Box 
                                  sx={{ 
                                    px: 1.5,
                                    py: 0.25,
                                    borderRadius: 1.5,
                                    bgcolor: priorityStyle.bg,
                                    border: `1.5px solid ${priorityStyle.border}`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 0.5
                                  }}
                                >
                                  <Typography variant="caption" sx={{ fontSize: '0.75rem' }}>
                                    {priorityStyle.icon}
                                  </Typography>
                                  <Typography 
                                    variant="caption" 
                                    sx={{ 
                                      color: priorityStyle.text,
                                      fontWeight: 700,
                                      fontSize: '0.7rem'
                                    }}
                                  >
                                    {ticket.priority_name}
                                  </Typography>
                                </Box>
                              </Box>

                              <Typography 
                                variant="body2" 
                                sx={{ 
                                  color: '#6b7280',
                                  mb: 1.5,
                                  display: '-webkit-box',
                                  WebkitLineClamp: 1,
                                  WebkitBoxOrient: 'vertical',
                                  overflow: 'hidden',
                                  lineHeight: 1.5
                                }}
                              >
                                {ticket.description}
                              </Typography>

                              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                  <Box 
                                    sx={{ 
                                      width: 24,
                                      height: 24,
                                      borderRadius: 1,
                                      bgcolor: '#eff6ff',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center'
                                    }}
                                  >
                                    <Calendar size={12} color="#2563eb" />
                                  </Box>
                                  <Typography variant="caption" sx={{ color: '#6b7280', fontWeight: 500, fontSize: '0.75rem' }}>
                                    {new Date(ticket.created_at).toLocaleDateString('he-IL')}
                                  </Typography>
                                </Box>

                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                  <Box 
                                    sx={{ 
                                      width: 24,
                                      height: 24,
                                      borderRadius: 1,
                                      bgcolor: '#fef3c7',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center'
                                    }}
                                  >
                                    <Clock size={12} color="#f59e0b" />
                                  </Box>
                                  <Typography variant="caption" sx={{ color: '#6b7280', fontWeight: 500, fontSize: '0.75rem' }}>
                                    {new Date(ticket.created_at).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })}
                                  </Typography>
                                </Box>

                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                  <Avatar 
                                    sx={{ 
                                      width: 24,
                                      height: 24,
                                      bgcolor: '#f3e5f5',
                                      color: '#7c3aed',
                                      fontSize: '0.65rem',
                                      fontWeight: 700
                                    }}
                                  >
                                    {authorName.charAt(0).toUpperCase()}
                                  </Avatar>
                                  <Typography variant="caption" sx={{ color: '#6b7280', fontWeight: 500, fontSize: '0.75rem' }}>
                                    {authorName}
                                  </Typography>
                                </Box>
                              </Box>
                            </Box>

                            <Button
                              className="view-btn"
                              variant="outlined"
                              size="small"
                              startIcon={<Eye size={14} />}
                              sx={{
                                textTransform: 'none',
                                fontWeight: 600,
                                borderRadius: 1.5,
                                px: 1.5,
                                py: 0.75,
                                borderColor: '#e5e7eb',
                                color: '#1976d2',
                                minWidth: '80px',
                                transition: 'all 0.3s ease',
                                fontSize: '0.8rem',
                                borderWidth: '1.5px',
                                flexDirection: 'row-reverse',
                                gap: 0.75,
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
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminDashboard;