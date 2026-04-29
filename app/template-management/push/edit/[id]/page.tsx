import TemplateWizard from '@/modules/template-management/components/TemplateWizard';
import React from 'react';

interface Props {
  params: Promise<{ id: string }>;
}

const PushEditPage = async ({ params }: Props) => {
  const { id } = await params;
  void id;
  return <TemplateWizard type="push" />;
};

export default PushEditPage;
