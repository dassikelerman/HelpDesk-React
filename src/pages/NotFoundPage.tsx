import { Box, Typography, Button, Container } from '@mui/material';
import { Home, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #e3f2fd 0%, #f3e5f5 100%)',
        direction: 'rtl'
      }}
    >
      <Container maxWidth="sm">
        <Box sx={{ textAlign: 'center' }}>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '6rem', md: '10rem' },
              fontWeight: 800,
              color: '#2563eb',
              mb: 2,
              textShadow: '4px 4px 0px rgba(0,0,0,0.05)'
            }}
          >
            404
          </Typography>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: '#1f2937',
              mb: 2
            }}
          >
            הדף לא נמצא
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: '#6b7280',
              mb: 4,
              lineHeight: 1.7
            }}
          >
            מצטערים, הדף שחיפשת לא קיים במערכת. ייתכן שהוא הוסר או שהכתובת שגויה.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              startIcon={<Home size={20} />}
              onClick={() => navigate('/')}
              sx={{
                py: 1.5,
                px: 4,
                borderRadius: 3,
                textTransform: 'none',
                fontWeight: 600,
                bgcolor: '#2563eb',
                boxShadow: '0 4px 14px 0 rgba(37, 99, 235, 0.39)',
                flexDirection: 'row-reverse',
                '&:hover': {
                  bgcolor: '#1e40af',
                  boxShadow: '0 6px 20px rgba(37, 99, 235, 0.5)',
                  transform: 'translateY(-2px)'
                },
                transition: 'all 0.3s ease'
              }}
            >
              חזרה לדף הבית
            </Button>
            <Button
              variant="outlined"
              size="large"
              startIcon={<ArrowRight size={20} />}
              onClick={() => navigate(-1)}
              sx={{
                py: 1.5,
                px: 4,
                borderRadius: 3,
                textTransform: 'none',
                fontWeight: 600,
                borderWidth: 2,
                borderColor: '#2563eb',
                color: '#2563eb',
                flexDirection: 'row-reverse',
                '&:hover': {
                  borderWidth: 2,
                  transform: 'translateY(-2px)',
                  bgcolor: '#eff6ff'
                },
                transition: 'all 0.3s ease'
              }}
            >
              חזרה אחורה
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default NotFoundPage;