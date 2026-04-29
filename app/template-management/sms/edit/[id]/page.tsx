import TemplateWizard from '@/modules/template-management/components/TemplateWizard';
import React from 'react';

interface Props {
  params: Promise<{ id: string }>;
}

const SmsEditPage = async ({ params }: Props) => {
  const { id } = await params;
  void id;
  return <TemplateWizard type="sms" />;
};

export default SmsEditPage;
