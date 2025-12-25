import React from 'react'
import TicketsListPage from '../tickets/TicketsListPage'
import { Box } from '@mui/material'

const AgentDashboard = () => {
 return (
    <Box sx={{ width: '100%', maxWidth: '100%' }}>
      <TicketsListPage />
    </Box>
  );
}
export default AgentDashboard