'use client';

import { Box } from '@mui/material';
import { SidebarContext, useSidebarState } from './hooks/useSidebar';
import Sidebar from './index';

export default function SideBarProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const sidebarState = useSidebarState();

  return (
    <SidebarContext.Provider value={sidebarState}>
      <Box sx={{ display: 'flex', minHeight: '100vh' }}>
        {/* Sidebar */}
        <Sidebar />

        {/* Main content */}
        <Box
          component="main"
          sx={{
            flex: 1,
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            transition: 'margin 0.25s cubic-bezier(0.4,0,0.2,1)',
            overflowX: 'hidden',
          }}
        >
          {children}
        </Box>
      </Box>
    </SidebarContext.Provider>
  );
}
