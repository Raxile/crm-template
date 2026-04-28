'use client';

import { Box, Typography } from '@mui/material';

export default function Home() {
  return (
    <Box
      sx={{
        height: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Typography variant="h4" sx={{ fontWeight: 600 }}>
        Dashboard
      </Typography>
    </Box>
  );
}
