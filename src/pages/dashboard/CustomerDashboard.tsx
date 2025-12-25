import React from 'react'
import { Link } from 'react-router-dom'
import { Box, Typography, Button, Card, CardContent, Grid } from '@mui/material'
import { Ticket, Plus, Eye } from 'lucide-react'

const CustomerDashboard = () => {
  return (
    <Box sx={{ width: '100%', maxWidth: '100%', direction: 'rtl' }}>
      <Box sx={{ mb: 5 }}>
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
          ברוך הבא למערכת הפניות
        </Typography>
        <Typography 
          variant="body1" 
          sx={{ 
            color: 'text.secondary',
            fontWeight: 400,
            textAlign: 'right'
          }}
        >
          נשמח לעזור לך עם כל שאלה או בעיה
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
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
            <CardContent sx={{ p: 4, textAlign: 'center', direction: 'rtl' }}>
              <Box 
                sx={{ 
                  width: 72,
                  height: 72,
                  borderRadius: 2,
                  bgcolor: 'primary.50',
                  color: 'primary.main',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 3
                }}
              >
                <Eye size={36} />
              </Box>
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 700,
                  color: 'text.primary',
                  mb: 2,
                  textAlign: 'center'
                }}
              >
                הפניות שלי
              </Typography>
              <Typography 
                variant="body2" 
                sx={{ 
                  color: 'text.secondary',
                  mb: 3,
                  textAlign: 'center'
                }}
              >
                צפה בכל הפניות שפתחת ובמצבן הנוכחי
              </Typography>
              <Button
                component={Link}
                to="/tickets"
                variant="outlined"
                startIcon={<Eye size={18} />}
                fullWidth
                sx={{ 
                  textTransform: 'none',
                  fontWeight: 600,
                  py: 1.5,
                  borderColor: 'primary.main',
                  color: 'primary.main',
                  '&:hover': {
                    borderColor: 'primary.dark',
                    bgcolor: 'primary.50'
                  }
                }}
              >
                צפייה בפניות
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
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
            <CardContent sx={{ p: 4, textAlign: 'center', direction: 'rtl' }}>
              <Box 
                sx={{ 
                  width: 72,
                  height: 72,
                  borderRadius: 2,
                  bgcolor: '#e8f5e9',
                  color: '#2e7d32',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 3
                }}
              >
                <Plus size={36} />
              </Box>
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 700,
                  color: 'text.primary',
                  mb: 2,
                  textAlign: 'center'
                }}
              >
                פניה חדשה
              </Typography>
              <Typography 
                variant="body2" 
                sx={{ 
                  color: 'text.secondary',
                  mb: 3,
                  textAlign: 'center'
                }}
              >
                פתח פניה חדשה ונשיב לך בהקדם האפשרי
              </Typography>
              <Button
                component={Link}
                to="/tickets/create"
                variant="contained"
                startIcon={<Plus size={18} />}
                fullWidth
                sx={{ 
                  textTransform: 'none',
                  fontWeight: 600,
                  py: 1.5,
                  bgcolor: '#2e7d32',
                  color: 'white',
                  boxShadow: 'none',
                  '&:hover': {
                    bgcolor: '#1b5e20',
                    boxShadow: '0 4px 12px rgba(46, 125, 50, 0.3)'
                  }
                }}
              >
                פתיחת פניה חדשה
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{xs:5}}>
          <Card 
            elevation={0}
            sx={{ 
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 2,
              bgcolor: '#fafafa'
            }}
          >
            <CardContent sx={{ p: 4, direction: 'rtl' }}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                <Box 
                  sx={{ 
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    bgcolor: 'white',
                    border: '1px solid',
                    borderColor: 'divider',
                    color: 'primary.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <Ticket size={24} />
                </Box>
                <Box sx={{ textAlign: 'right' }}>
                  <Typography 
                    variant="body1" 
                    sx={{ 
                      fontWeight: 600,
                      color: 'text.primary',
                      mb: 1
                    }}
                  >
                    איך אנחנו יכולים לעזור?
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: 'text.secondary',
                      lineHeight: 1.7
                    }}
                  >
                    צוות התמיכה שלנו זמין לסייע לך בכל שאלה או בעיה. פתח פניה חדשה ונחזור אליך בהקדם האפשרי. 
                    תוכל לעקוב אחר התקדמות הפניה ולקבל עדכונים בזמן אמת.
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}

export default CustomerDashboard