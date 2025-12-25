import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ticketsService } from "../../services/ticketsService";
import { commentService } from "../../services/commentsService";
import { statusesService } from "../../services/statusesService";
import { priorityService } from "../../services/priorityService";
import { useAuth } from "../../context/AuthContext";
import type { Comment } from "../../types/CommentData";
import type { status, priority } from "../../types/TicketsData";
import { usersService } from "../../services/usersService";
import type { User } from "../../types/AuthData";
import { 
  Box, 
  Typography, 
  Card, 
  CardContent, 
  TextField, 
  Button, 
  Select, 
  MenuItem, 
  FormControl,
  Chip,
  CircularProgress,
  Alert,
  Avatar,
  Stack,
  Paper,
  Grid,
  Divider
} from '@mui/material';
import { ArrowRight, Send, Trash2, Calendar, MessageSquare, Lock, User as UserIcon, AlertCircle } from 'lucide-react';

const TicketDetailPage = () => {
  const { state } = useAuth();
  const { ticketId } = useParams();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [newCommentText, setNewCommentText] = useState("");

  const id = Number(ticketId);
  const token = state.token!;
  const role = state.user?.role;
  const currentUserId = state.user?.id;

  const {
    data: ticket,
    isLoading: ticketLoading,
    error: ticketError,
  } = useQuery({
    queryKey: ["ticket", id],
    queryFn: () =>
      ticketsService.getTicketById(token, id).then((res) => res.data),
    enabled: !!id && !!token,
  });

  const {
    data: comments = [],
    isLoading: commentsLoading,
  } = useQuery({
    queryKey: ["comments", id],
    queryFn: () =>
      commentService.getComment(id, token).then((res) => res.data),
    enabled: !!id && !!token,
  });

  const {
    data: statuses = [],
  } = useQuery({
    queryKey: ["statuses"],
    queryFn: () =>
      statusesService.getStatuses(token).then((res) => res.data),
  });

  const {
    data: priorities = [],
  } = useQuery({
    queryKey: ["priorities"],
    queryFn: () =>
      priorityService.getPriorities(token).then((res) => res.data),
  });

  const {
    data: agents = [],
  } = useQuery({
    queryKey: ["agents"],
    queryFn: () =>
      usersService.getAll(token).then(res => res.data),
    enabled: role === "admin",
  });

  const updateTicketMutation = useMutation({
    mutationFn: (data: Partial<{
      status_id: number;
      priority_id: number;
    }>) => ticketsService.patchTicket(token, id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ticket", id] });
    },
  });

  const updateTicketAgent = useMutation({
    mutationFn: (data: Partial<{
      assigned_to: number
    }>) => ticketsService.patchTicket(token, id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ticket", id] });
    },
  });

  const addCommentMutation = useMutation({
    mutationFn: (content: string) =>
      commentService.createComment(id, token, content),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", id] });
      setNewCommentText("");
    },
  });

  const deleteTicketMutation = useMutation({
    mutationFn: (ticketId: number) =>
      ticketsService.deleteTicket(token, ticketId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tickets", id] });
      navigate("/tickets");
    },
  });

  const getPriorityStyle = (priority: string) => {
    switch (priority?.toLowerCase()) {
      case 'high':
      case 'גבוה':
        return { color: 'error', bg: '#fef2f2', text: '#dc2626', border: '#fca5a5' };
      case 'medium':
      case 'בינוני':
        return { color: 'warning', bg: '#fffbeb', text: '#f59e0b', border: '#fcd34d' };
      case 'low':
      case 'נמוך':
        return { color: 'success', bg: '#ecfdf5', text: '#059669', border: '#6ee7b7' };
      default:
        return { color: 'default', bg: '#f3f4f6', text: '#6b7280', border: '#d1d5db' };
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'closed':
      case 'סגור':
        return { color: 'success', bg: '#ecfdf5', text: '#059669' };
      case 'open':
      case 'פתוח':
        return { color: 'info', bg: '#eff6ff', text: '#2563eb' };
      case 'in_progress':
      case 'in progress':
      case 'בטיפול':
        return { color: 'warning', bg: '#fffbeb', text: '#f59e0b' };
      default:
        return { color: 'default', bg: '#f3f4f6', text: '#6b7280' };
    }
  };

  const isTicketClosed = ticket?.status_name?.toLowerCase() === 'closed' || ticket?.status_name === 'סגור';

  if (ticketLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (ticketError || !ticket) {
    return (
      <Alert severity="error" sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
        שגיאה בטעינת הפניה
      </Alert>
    );
  }

  const priorityStyle = getPriorityStyle(ticket.priority_name);
  const statusStyle = getStatusStyle(ticket.status_name);

  return (
    <Box sx={{ width: '100%', maxWidth: '100%', direction: 'rtl' }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography 
            variant="h4" 
            sx={{ 
              fontWeight: 700,
              color: 'text.primary',
              letterSpacing: '-0.02em'
            }}
          >
            פרטי פניה #{id}
          </Typography>

          {role === "admin" && (
            <Button
              variant="outlined"
              color="error"
              startIcon={<Trash2 size={18} />}
              disabled={comments.length > 0 || deleteTicketMutation.isPending}
              onClick={() => deleteTicketMutation.mutate(id)}
              sx={{
                textTransform: 'none',
                fontWeight: 600,
                borderRadius: 2,
                flexDirection: 'row-reverse',
                '&:disabled': {
                  opacity: 0.5
                }
              }}
            >
              {deleteTicketMutation.isPending ? 'מוחק...' : 'מחיקת פניה'}
            </Button>
          )}
        </Box>

        {role !== "admin" && (
          <Button
            component={Link}
            to="/tickets"
            startIcon={<ArrowRight size={18} />}
            sx={{
              textTransform: 'none',
              fontWeight: 500,
              color: 'text.secondary',
              flexDirection: 'row-reverse',
              p: 0
            }}
          >
            חזרה לרשימת הפניות
          </Button>
        )}
      </Box>

      <Grid container spacing={3}>
        {/* Ticket Info Card */}
        <Grid size={{ xs: 12, md: 8}}>
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, mb: 3 }}>
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 3 }}>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, color: '#1f2937' }}>
                    {ticket.subject}
                  </Typography>
                  
                  <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
                    <Box 
                      sx={{ 
                        px: 2,
                        py: 0.75,
                        borderRadius: 2,
                        bgcolor: priorityStyle.bg,
                        border: `1.5px solid ${priorityStyle.border}`
                      }}
                    >
                      <Typography variant="body2" sx={{ color: priorityStyle.text, fontWeight: 700, fontSize: '0.85rem' }}>
                        {ticket.priority_name}
                      </Typography>
                    </Box>
                    
                    <Box 
                      sx={{ 
                        px: 2,
                        py: 0.75,
                        borderRadius: 2,
                        bgcolor: statusStyle.bg,
                        border: `1.5px solid ${statusStyle.bg}`
                      }}
                    >
                      <Typography variant="body2" sx={{ color: statusStyle.text, fontWeight: 700, fontSize: '0.85rem' }}>
                        {ticket.status_name}
                      </Typography>
                    </Box>
                  </Box>

                  <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.7, mb: 3 }}>
                    {ticket.description}
                  </Typography>

                  <Divider sx={{ mb: 2 }} />

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
                    <Calendar size={16} />
                    <Typography variant="body2">
                      נוצר ב-{new Date(ticket.created_at).toLocaleDateString('he-IL')} בשעה {new Date(ticket.created_at).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </CardContent>
          </Card>

          {/* Chat Section - Smaller */}
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
            <CardContent sx={{ p: 0 }}>
              <Box sx={{ p: 2.5, borderBottom: '1px solid', borderColor: 'divider', bgcolor: '#fafafa' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <MessageSquare size={20} />
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    שיחה ({comments.length})
                  </Typography>
                  {isTicketClosed && (
                    <Chip 
                      icon={<Lock size={14} />} 
                      label="סגור" 
                      size="small" 
                      color="default"
                      sx={{ mr: 'auto' }}
                    />
                  )}
                </Box>
              </Box>

              <Box 
                sx={{ 
                  p: 2.5, 
                  maxHeight: '400px', 
                  overflowY: 'auto',
                  bgcolor: '#efeae2',
                  backgroundImage: `
                  radial-gradient(rgba(0,0,0,0.08) 0.9px, transparent 0.9px)
                  `,
                backgroundSize: '20px 20px'
                }}
              >
                {commentsLoading ? (
                  <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                    <CircularProgress size={24} />
                  </Box>
                ) : comments.length === 0 ? (
                  <Box sx={{ textAlign: 'center', py: 6 }}>
                    <MessageSquare size={48} color="#d1d5db" style={{ marginBottom: '12px' }} />
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      אין הודעות עדיין
                    </Typography>
                  </Box>
                ) : (
                  <Stack spacing={2}>
                    {comments.map((comment: Comment) => {
                      const isCurrentUser = comment.author_id === currentUserId;
                      
                      return (
                        <Box 
                          key={comment.id}
                          sx={{ 
                            display: 'flex',
                            flexDirection: isCurrentUser ? 'row' : 'row-reverse',
                            gap: 1.5,
                            alignItems: 'flex-start'
                          }}
                        >
                          <Avatar 
                            sx={{ 
                              width: 32, 
                              height: 32, 
                              bgcolor: isCurrentUser ? '#d1d5db' : '#e5e7eb',
                              color: '#374151',
                              fontSize: '0.75rem',
                              fontWeight: 600
                            }}
                          >
                            {comment.author_name?.charAt(0)?.toUpperCase()}
                          </Avatar>

                          <Box sx={{ 
                            maxWidth: '70%',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: isCurrentUser ? 'flex-start' : 'flex-end'
                          }}>
                            <Typography 
                              variant="caption" 
                              sx={{ 
                                color: 'text.secondary',
                                mb: 0.5,
                                px: 1,
                                fontWeight: 500,
                                fontSize: '0.7rem'
                              }}
                            >
                              {comment.author_name}
                            </Typography>
                            
                            <Paper
                              elevation={0}
                              sx={{
                                p: 1.5,
                                borderRadius: isCurrentUser ? '12px 12px 12px 3px' : '12px 12px 3px 12px',
                                bgcolor: isCurrentUser ? '#e7f6d5' : 'white',
                                color: '#1f2937',
                                border: 'none',
                                boxShadow: '0 1px 2px rgba(0, 0, 0, 0.08)'
                              }}
                            >
                              <Typography 
                                variant="body2" 
                                sx={{ 
                                  lineHeight: 1.5,
                                  wordBreak: 'break-word',
                                  fontSize: '0.875rem'
                                }}
                              >
                                {comment.content}
                              </Typography>
                            </Paper>

                            <Typography 
                              variant="caption" 
                              sx={{ 
                                color: 'text.secondary',
                                mt: 0.5,
                                px: 1,
                                fontSize: '0.65rem'
                              }}
                            >
                              {new Date(comment.created_at).toLocaleTimeString('he-IL', { 
                                hour: '2-digit', 
                                minute: '2-digit' 
                              })}
                            </Typography>
                          </Box>
                        </Box>
                      );
                    })}
                  </Stack>
                )}
              </Box>

              <Box sx={{ p: 2.5, borderTop: '1px solid', borderColor: 'divider', bgcolor: 'white' }}>
                {isTicketClosed ? (
                  <Alert 
                    severity="info" 
                    icon={<Lock size={18} />}
                    sx={{ 
                      borderRadius: 2,
                      '& .MuiAlert-message': {
                        width: '100%',
                        textAlign: 'center'
                      }
                    }}
                  >
                    הפניה סגורה - לא ניתן להוסיף תגובות
                  </Alert>
                ) : (
                  <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-end' }}>
                    <TextField
                      fullWidth
                      multiline
                      rows={2}
                      value={newCommentText}
                      onChange={(e) => setNewCommentText(e.target.value)}
                      placeholder="כתוב הודעה..."
                      variant="outlined"
                      size="small"
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2,
                          bgcolor: '#fafafaff',
                          '&:hover': {
                            bgcolor: '#f3f4f6'
                          }
                        }
                      }}
                    />
                    <Button
                      variant="contained"
                      onClick={() => addCommentMutation.mutate(newCommentText)}
                      disabled={addCommentMutation.isPending || !newCommentText.trim()}
                      sx={{
                        minWidth: '48px',
                        height: '48px',
                        borderRadius: 2,
                        bgcolor: '#1976d2',
                        boxShadow: 'none',
                        '&:hover': {
                          bgcolor: '#1976d2',
                          boxShadow: '0 2px 8px rgba(107, 114, 128, 0.3)',
                        },
                        '&:disabled': {
                          opacity: 0.4
                        }
                      }}
                    >
                      <Send size={18} />
                    </Button>
                  </Box>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Sidebar */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, position: 'sticky', top: 80 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                פרטים
              </Typography>

              <Box sx={{ mb: 3 }}>
                <Typography variant="body2" sx={{ fontWeight: 600, mb: 1.5, color: 'text.secondary' }}>
                  סטטוס
                </Typography>
                {role === "customer" ? (
                  <Chip 
                    label={ticket.status_name} 
                    color={statusStyle.color as any}
                    sx={{ fontWeight: 500 }}
                  />
                ) : (
                  <FormControl fullWidth size="small">
                    <Select
                      value={ticket.status_id}
                      onChange={(e) =>
                        updateTicketMutation.mutate({
                          status_id: Number(e.target.value),
                        })
                      }
                      sx={{ borderRadius: 1.5 }}
                    >
                      {statuses.map((s: status) => (
                        <MenuItem key={s.id} value={s.id}>
                          {s.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                )}
              </Box>

              <Box sx={{ mb: 3 }}>
                <Typography variant="body2" sx={{ fontWeight: 600, mb: 1.5, color: 'text.secondary' }}>
                  עדיפות
                </Typography>
                {role === "customer" ? (
                  <Chip 
                    label={ticket.priority_name} 
                    color={priorityStyle.color as any}
                    sx={{ fontWeight: 500 }}
                  />
                ) : (
                  <FormControl fullWidth size="small">
                    <Select
                      value={ticket.priority_id}
                      onChange={(e) =>
                        updateTicketMutation.mutate({
                          priority_id: Number(e.target.value),
                        })
                      }
                      sx={{ borderRadius: 1.5 }}
                    >
                      {priorities.map((p: priority) => (
                        <MenuItem key={p.id} value={p.id}>
                          {p.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                )}
              </Box>

              {role === "admin" && (
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 1.5, color: 'text.secondary' }}>
                    שיוך לנציג
                  </Typography>
                  <FormControl fullWidth size="small">
                    <Select
                      value={ticket.assigned_to ?? ""}
                      onChange={(e) =>
                        updateTicketAgent.mutate({
                          assigned_to: Number(e.target.value),
                        })
                      }
                      displayEmpty
                      sx={{ borderRadius: 1.5 }}
                    >
                      <MenuItem value="">בחר נציג</MenuItem>
                      {agents
                        .filter((agent: User) => agent.role === "agent")
                        .map((agent) => (
                          <MenuItem key={agent.id} value={agent.id}>
                            {agent.name}
                          </MenuItem>
                        ))}
                    </Select>
                  </FormControl>
                </Box>
              )}

              {updateTicketMutation.isPending && (
                <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CircularProgress size={16} />
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    מעדכן...
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default TicketDetailPage;