'use client';

import PageHeader from '@/components/layout/PageHeader';
import { Box, Card, Tab, Tabs, useTheme } from '@mui/material';
import React from 'react';
import useTemplateList from './hooks/useTemplateList';
import type { TemplateType } from './types';
import EmailTemplates from './components/email-templates';
import SmsTemplates from './components/sms-templates';
import PopupTemplates from './components/popup-templates';
import PushTemplates from './components/push-templates';

interface TabConfig {
  value: TemplateType;
  label: string;
  icon: string;
}

const TABS: TabConfig[] = [
  { value: 'email', label: 'Email', icon: 'ri-mail-line' },
  { value: 'sms', label: 'SMS', icon: 'ri-message-2-line' },
  { value: 'popup', label: 'Popup', icon: 'ri-layout-2-line' },
  { value: 'push', label: 'Push Notification', icon: 'ri-notification-3-line' },
];

const TemplateManagement: React.FC = () => {
  const theme = useTheme();
  const { activeTab, handleTabChange } = useTemplateList();

  const renderTabContent = () => {
    switch (activeTab) {
      case 'email':
        return <EmailTemplates />;
      case 'sms':
        return <SmsTemplates />;
      case 'popup':
        return <PopupTemplates />;
      case 'push':
        return <PushTemplates />;
    }
  };

  return (
    <>
      <PageHeader
        title="Template Management"
        description="Create and manage reusable notification templates across Email, SMS, Popup, and Push channels."
      />

      <Box sx={{ px: { xs: 2, md: 3 }, pb: 4 }}>
        <Card
          sx={{
            borderRadius: 2,
            boxShadow: 'none',
            border: `1px solid ${theme.palette.divider}`,
            overflow: 'clip',
          }}
        >
          {/* Tab header */}
          <Box sx={{ borderBottom: `1px solid ${theme.palette.divider}` }}>
            <Tabs
              value={activeTab}
              onChange={handleTabChange}
              variant="scrollable"
              scrollButtons="auto"
              sx={{
                px: 2,
                '& .MuiTab-root': { minHeight: 52, textTransform: 'none', fontWeight: 500 },
                '& .Mui-selected': { fontWeight: 700 },
              }}
            >
              {TABS.map((tab) => (
                <Tab
                  key={tab.value}
                  value={tab.value}
                  label={tab.label}
                  icon={<i className={tab.icon} />}
                  iconPosition="start"
                />
              ))}
            </Tabs>
          </Box>

          {/* Tab content */}
          <Box>{renderTabContent()}</Box>
        </Card>
      </Box>
    </>
  );
};

export default TemplateManagement;
