import type {
  EmailTemplate,
  PopupTemplate,
  PushTemplate,
  SmsTemplate,
  Template,
  TemplateFormData,
  TemplateType,
  ValidationResult,
} from '../types';

export function extractVariables(content: string): string[] {
  const matches = content.match(/\{\{[a-zA-Z0-9_.]+\}\}/g);
  return matches ? [...new Set(matches)] : [];
}

export function generateEmailPayload(
  formData: TemplateFormData,
  isEdit = false,
): Partial<EmailTemplate> {
  const allHtml = Object.values(formData.htmlContent).join(' ');
  const allSubject = Object.values(formData.subject).join(' ');
  const variables = extractVariables(`${allHtml} ${allSubject}`);

  const payload: Partial<EmailTemplate> = {
    name: formData.name,
    type: 'email',
    category: formData.category as EmailTemplate['category'],
    isActive: formData.isActive,
    isPrimary: formData.isPrimary,
    eventType: formData.eventType as EmailTemplate['eventType'],
    fromEmail: formData.fromEmail,
    fromName: formData.fromName,
    subject: formData.subject,
    htmlContent: formData.htmlContent,
    ...(formData.textContent && { textContent: formData.textContent }),
    variables,
  };

  if (isEdit) {
    delete payload.type;
  }

  return payload;
}

export function generateSmsPayload(
  formData: TemplateFormData,
  isEdit = false,
): Partial<SmsTemplate> {
  const allText = Object.values(formData.message).join(' ');
  const variables = extractVariables(allText);

  const payload: Partial<SmsTemplate> = {
    name: formData.name,
    type: 'sms',
    category: formData.category as SmsTemplate['category'],
    isActive: formData.isActive,
    isPrimary: formData.isPrimary,
    message: formData.message,
    maxLength: formData.maxLength,
    unicode: formData.unicode,
    variables,
  };

  if (isEdit) {
    delete payload.type;
  }

  return payload;
}

export function generatePopupPayload(
  formData: TemplateFormData,
  isEdit = false,
): Partial<PopupTemplate> {
  const allText = [
    ...Object.values(formData.popupTitle),
    ...Object.values(formData.popupContent),
  ].join(' ');
  const variables = extractVariables(allText);

  const payload: Partial<PopupTemplate> = {
    name: formData.name,
    type: 'popup',
    category: formData.category as PopupTemplate['category'],
    isActive: formData.isActive,
    isPrimary: formData.isPrimary,
    title: formData.popupTitle,
    content: formData.popupContent,
    ...(formData.actionUrl && { actionUrl: formData.actionUrl }),
    metadata: formData.metadata,
    variables,
  };

  if (isEdit) {
    delete payload.type;
  }

  return payload;
}

export function generatePushPayload(
  formData: TemplateFormData,
  isEdit = false,
): Partial<PushTemplate> {
  const allText = [...Object.values(formData.pushTitle), ...Object.values(formData.pushBody)].join(
    ' ',
  );
  const variables = extractVariables(allText);

  const payload: Partial<PushTemplate> = {
    name: formData.name,
    type: 'push',
    category: formData.category as PushTemplate['category'],
    isActive: formData.isActive,
    isPrimary: formData.isPrimary,
    title: formData.pushTitle,
    body: formData.pushBody,
    ...(formData.pushIcon && { icon: formData.pushIcon }),
    ...(formData.actionUrl && { actionUrl: formData.actionUrl }),
    metadata: formData.pushMetadata,
    variables,
  };

  if (isEdit) {
    delete payload.type;
  }

  return payload;
}

export function generateTemplatePayload(
  type: TemplateType,
  formData: TemplateFormData,
  isEdit = false,
): Partial<Template> {
  switch (type) {
    case 'email':
      return generateEmailPayload(formData, isEdit) as Partial<Template>;
    case 'sms':
      return generateSmsPayload(formData, isEdit) as Partial<Template>;
    case 'popup':
      return generatePopupPayload(formData, isEdit) as Partial<Template>;
    case 'push':
      return generatePushPayload(formData, isEdit) as Partial<Template>;
  }
}

export function validateTemplatePayload(
  type: TemplateType,
  payload: Partial<Template>,
): ValidationResult {
  const errors: Record<string, string> = {};

  if (!payload.name?.trim()) errors.name = 'Name is required';
  if (!payload.category) errors.category = 'Category is required';

  if (type === 'email') {
    const p = payload as Partial<EmailTemplate>;
    if (!p.eventType) errors.eventType = 'Event type is required';
    if (!p.fromEmail?.trim()) errors.fromEmail = 'Sender email is required';
    if (!p.fromName?.trim()) errors.fromName = 'Sender name is required';
    if (!p.subject?.['en']?.trim()) errors['subject.en'] = 'English subject is required';
    if (!p.htmlContent?.['en']?.trim())
      errors['htmlContent.en'] = 'English HTML content is required';
  }

  if (type === 'sms') {
    const p = payload as Partial<SmsTemplate>;
    if (!p.message?.['en']?.trim()) errors['message.en'] = 'English message is required';
  }

  if (type === 'popup') {
    const p = payload as Partial<PopupTemplate>;
    if (!p.title?.['en']?.trim()) errors['title.en'] = 'English title is required';
    if (!p.content?.['en']?.trim()) errors['content.en'] = 'English content is required';
    if (p.metadata && p.metadata.width < 100) errors['metadata.width'] = 'Width must be ≥ 100px';
    if (p.metadata && p.metadata.height < 100) errors['metadata.height'] = 'Height must be ≥ 100px';
  }

  if (type === 'push') {
    const p = payload as Partial<PushTemplate>;
    if (!p.title?.['en']?.trim()) errors['title.en'] = 'English title is required';
    if (!p.body?.['en']?.trim()) errors['body.en'] = 'English body is required';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}
