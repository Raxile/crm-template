# Template Management

A multi-channel notification template system for managing Email, SMS, Popup, and Push notification templates with multilingual support and real-time previews.

---

## Table of Contents

- [Overview](#overview)
- [Routes](#routes)
- [File Structure](#file-structure)
- [Template Types](#template-types)
- [Data Models](#data-models)
- [API Endpoints](#api-endpoints)
- [Components](#components)
- [Hooks](#hooks)
- [Utilities](#utilities)
- [Multilingual Support](#multilingual-support)
- [Validation](#validation)

---

## Overview

Template Management provides a tabbed interface where admins can create, view, edit, delete, and preview templates for four notification channels. Each template type supports multiple languages, campaign categories, and a live preview panel while editing.

Key capabilities:

- CRUD operations for Email, SMS, Popup, and Push templates
- Multi-language content (subject, body, title stored per locale)
- Wizard-style create/edit form with a sticky live preview column
- Email-specific features: event type binding, sender configuration, test email dispatch
- Popup-specific features: full design customization (colors, fonts, animations, positioning)
- Push-specific features: priority, TTL, sound/vibrate/badge toggles

---

## Routes

| Path                                   | Description                                     |
| -------------------------------------- | ----------------------------------------------- |
| `/template-management`                 | Main view with tabs for all four template types |
| `/template-management/email/create`    | Create a new email template                     |
| `/template-management/email/edit/[id]` | Edit an existing email template                 |
| `/template-management/sms/create`      | Create a new SMS template                       |
| `/template-management/sms/edit/[id]`   | Edit an existing SMS template                   |
| `/template-management/popup/create`    | Create a new popup template                     |
| `/template-management/popup/edit/[id]` | Edit an existing popup template                 |
| `/template-management/push/create`     | Create a new push notification template         |
| `/template-management/push/edit/[id]`  | Edit an existing push notification template     |

---

## File Structure

```
src/
├── pages/
│   ├── template-management.js                      # Route entry point
│   └── template-management/
│       ├── email/
│       │   ├── create.js
│       │   └── edit/[id].js
│       ├── sms/
│       │   ├── create.js
│       │   └── edit/[id].js
│       ├── popup/
│       │   ├── create.js
│       │   └── edit/[id].js
│       └── push/
│           ├── create.js
│           └── edit/[id].js
└── views/
    └── template-management/
        ├── index.jsx                                # Tabbed main view
        ├── components/
        │   ├── TemplateWizard.jsx                  # Create/edit wizard
        │   ├── BasicInfoStep.jsx                   # Step 1: name, event type, from, toggles
        │   ├── ContentStep.jsx                     # Step 2: subject, body/HTML content
        │   ├── DesignStep.jsx                      # Step 3: popup styling (popup only)
        │   ├── SettingsStep.jsx                    # Step 4: SMS settings (SMS only)
        │   └── PreviewStep.jsx                     # Live preview panel
        ├── constants/
        │   └── templateConstants.js                # TEMPLATE_TYPE, CAMPAIGN_CATEGORY, event types
        ├── hooks/
        │   ├── useTemplete.js                      # List state, tab switching, filters
        │   └── useTemplateWizard.js                # Wizard form state and submit logic
        ├── utils/
        │   └── payloadGenerator.js                 # Form → API payload transformation + validation
        ├── email-templates/
        │   ├── index.jsx                           # Email list table + filter bar
        │   └── hooks/
        │       ├── useEmailTemplates.js            # Email CRUD operations
        │       └── useSendTestTemplate.js          # Send test email logic
        ├── sms-templates/
        │   ├── index.jsx                           # SMS list table
        │   └── hooks/
        │       └── useSmsTemplates.js              # SMS CRUD operations
        ├── popup-templates/
        │   ├── index.jsx                           # Popup card grid view
        │   └── hooks/
        │       └── usePopupTemplates.js            # Popup CRUD operations
        └── push-templates/
            ├── index.jsx                           # Push list table
            └── hooks/
                └── usePushTemplates.js             # Push CRUD operations
```

---

## Template Types

Defined in `constants/templateConstants.js`:

```js
TEMPLATE_TYPE = {
  EMAIL: 'email',
  SMS: 'sms',
  POPUP: 'popup',
  PUSH: 'push',
};
```

### Campaign Categories

Available across all template types:

| Value                | Description                  |
| -------------------- | ---------------------------- |
| `first_deposit`      | First deposit campaigns      |
| `bonus_code`         | Bonus code promotions        |
| `new_provider`       | New provider announcements   |
| `affiliate_specific` | Affiliate-targeted campaigns |
| `winning_players`    | Winning player notifications |
| `retention`          | Retention campaigns          |
| `welcome`            | Welcome campaigns            |

### Email Event Types

Email templates can be bound to a specific system event:

| Event                                     | Description                      |
| ----------------------------------------- | -------------------------------- |
| `EMAIL_VERIFICATION`                      | Email address verification       |
| `PHONE_VERIFICATION`                      | Phone number verification        |
| `PASSWORD_RESET`                          | Password reset flow              |
| `WELCOME_WITH_PASSWORD`                   | Welcome email including password |
| `WITHDRAWAL_APPROVED`                     | Withdrawal approved notification |
| `WITHDRAWAL_PENDING`                      | Withdrawal pending notification  |
| `WITHDRAWAL_DECLINED`                     | Withdrawal declined notification |
| `WITHDRAWAL_ADDRESS_CONFIRMATION`         | Withdrawal address confirmation  |
| `WITHDRAWAL_ADDRESS_CONFIRMATION_EXPIRED` | Confirmation link expired        |
| `DEPOSIT_APPROVED`                        | Deposit approved notification    |
| `DEPOSIT_PENDING`                         | Deposit pending notification     |
| `DEPOSIT_DECLINED`                        | Deposit declined notification    |
| `WELCOME`                                 | Generic welcome email            |
| `CAMPAIGN_TEMPLATE`                       | Manual campaign dispatch         |

---

## Data Models

### Common Fields (all types)

```ts
{
  id?: number          // Present only when editing
  name: string         // Required
  type: string         // One of TEMPLATE_TYPE values
  category: string     // One of CAMPAIGN_CATEGORY values
  isActive: boolean    // Default: true
  isPrimary: boolean   // Default: false
  createdAt?: string   // ISO datetime (read-only)
  variables?: string[] // Extracted {{variable}} placeholders
}
```

### Email Template

```ts
{
  ...CommonFields,
  eventType: string
  fromEmail: string
  fromName: string
  subject: { [locale: string]: string }        // e.g. { en: "Welcome!", fr: "Bienvenue!" }
  htmlContent: { [locale: string]: string }    // HTML body per language
  textContent?: string                         // Plain text fallback
}
```

### SMS Template

```ts
{
  ...CommonFields,
  message: { [locale: string]: string }   // SMS text per language (max 160 chars)
  maxLength?: number                       // Default: 160
  unicode?: boolean                        // Default: false
}
```

### Popup Template

```ts
{
  ...CommonFields,
  title: { [locale: string]: string }
  content: { [locale: string]: string }
  image?: File | string
  actionUrl?: string
  metadata: {
    backgroundColor: string
    textColor: string
    borderColor: string
    borderWidth: number
    borderRadius: number
    width: number               // Default: 400
    height: number              // Default: 300
    position: string            // center | top | bottom | top-left | top-right | bottom-left | bottom-right
    animation: string           // fadeIn | slideIn | zoomIn | bounce | flipIn | rotateIn
    animationDuration: number
    animationDelay: number
    animationEasing: string
    fontFamily: string          // Default: Roboto
    fontWeightTitle: number     // Default: 600
    fontSizeTitle: number       // Default: 20
    fontWeightContent: number   // Default: 400
    fontSizeContent: number     // Default: 14
    textAlign: string
    textTransform: string
    lineHeight: number
    letterSpacing: number
    shadow: number
    opacity: number
    padding: number
    margin: number
    overlayColor: string
    overlayOpacity: number
    overlayBlur: number
    imageMaxHeight: number
    showCloseButton: boolean    // Default: true
    autoClose: boolean          // Default: false
    autoCloseDelay: number      // Default: 5 (seconds)
  }
}
```

### Push Notification Template

```ts
{
  ...CommonFields,
  title: { [locale: string]: string }
  body: { [locale: string]: string }
  icon?: string               // Emoji or URL
  image?: File | string
  actionUrl?: string
  metadata: {
    color: string             // Hex color
    actionType: string        // open_app | open_screen
    priority: string          // normal | high | low
    ttl: number               // Time-to-live in seconds (Default: 3600)
    sound: boolean            // Default: true
    vibrate: boolean          // Default: true
    badge: boolean            // Default: false
    badgeCount: number        // Default: 1
    clickAction?: string
  }
}
```

---

## API Endpoints

Base URL: `{NEXT_PUBLIC_API_CRM_URL}/api/v1/admin/crm`

| Method   | Endpoint          | Description         | Key Params / Body                                       |
| -------- | ----------------- | ------------------- | ------------------------------------------------------- |
| `GET`    | `/templates`      | List templates      | `type`, `isPrimary`, `eventType`, pagination            |
| `GET`    | `/template`       | Get single template | `id`                                                    |
| `POST`   | `/templates`      | Create template     | Template object (multipart for image uploads)           |
| `PUT`    | `/templates`      | Update template     | Template object with `id` (multipart for image uploads) |
| `DELETE` | `/templates`      | Delete template     | `{ id }`                                                |
| `POST`   | `/test-templates` | Send test email     | `{ templateId, email, language, type }`                 |

### List Response Shape

```json
{
  "data": {
    "templates": [...],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 42
    }
  }
}
```

---

## Components

### `index.jsx` — Main Tabbed View

Material-UI `Tabs` with four panels. Switching tabs clears active filters and reloads the list for that type.

### `TemplateWizard.jsx` — Create / Edit Form

Two-column layout:

- **Left (7/12):** Scrollable form with sections separated by dividers
- **Right (5/12):** Sticky live preview that updates as the user types

Form sections rendered based on template type:

| Section       | Email | SMS | Popup | Push |
| ------------- | ----- | --- | ----- | ---- |
| BasicInfoStep | ✓     | ✓   | ✓     | ✓    |
| ContentStep   | ✓     | ✓   | ✓     | ✓    |
| DesignStep    | —     | —   | ✓     | —    |
| SettingsStep  | —     | ✓   | —     | —    |
| PreviewStep   | ✓     | ✓   | ✓     | ✓    |

### `BasicInfoStep.jsx`

Fields: template name, event type (email only), from email/name (email only), isActive toggle, isPrimary toggle, language tabs, subject (email/popup/push), title (popup/push).

### `ContentStep.jsx`

- **Email:** HTML editor + plain text fallback
- **SMS:** Textarea with real-time character count (160 limit)
- **Popup:** Content textarea + image upload
- **Push:** Body textarea + image upload

### `DesignStep.jsx` (Popup only)

Color pickers (background, text, border), dimension inputs, position dropdown, animation picker with duration/delay/easing, font settings, text styling, shadow/opacity, overlay settings, auto-close timer.

### `PreviewStep.jsx`

| Type  | Preview Format                              |
| ----- | ------------------------------------------- |
| Email | Sandboxed `<iframe>` rendering HTML content |
| SMS   | Phone handset mockup with message bubble    |
| Popup | Styled box applying all metadata values     |
| Push  | Notification card mockup                    |

### Type-Specific List Views

| Component                   | Display            | Columns                                                         |
| --------------------------- | ------------------ | --------------------------------------------------------------- |
| `email-templates/index.jsx` | Table              | name, subject, eventType, status, isPrimary, createdAt, actions |
| `sms-templates/index.jsx`   | Table              | name, message, category, status, createdAt, actions             |
| `popup-templates/index.jsx` | 3-column card grid | name, subject, category chip, status chip, color preview        |
| `push-templates/index.jsx`  | Table              | name, title, body, category, status, createdAt, actions         |

Email templates also include a filter bar for `isPrimary` and `eventType`.

### Preview Dialogs

Each type has a read-only preview dialog accessible from the list:

- **EmailPreviewDialog** — all language variants with subject + rendered HTML
- **SmsPreviewDialog** — phone mockup with SMS text
- **PopupPreviewDialog** — styled popup box
- **PushPreviewDialog** — notification card

---

## Hooks

### `useTemplete` (`hooks/useTemplete.js`)

Manages the main list view state.

```ts
const {
  listData, // All templates for the active tab
  activeTab, // Current template type string
  loading,
  pagination,
  filters,
  setActiveTab, // Switch tab + reset filters
  refreshData, // Re-fetch from API
  filterChange, // Update a filter value
  clearFilter, // Reset all filters
} = useTemplete();
```

### `useTemplateWizard` (`hooks/useTemplateWizard.js`)

Manages the create/edit wizard form state.

```ts
const {
  formData,
  errors,
  handleFieldChange,   // (field, value) => void
  validateStep,        // (stepIndex) => boolean
  handleFinish,        // Submit create or update
  handleSaveDraft,     // Save without activation
  addVariables         // (eventType, vars, callback) => void
} = useTemplateWizard(templateType, existingTemplate?)
```

### Type CRUD Hooks

Each hook exposes the same interface:

```ts
const {
  createTemplate, // (templateData) => Promise
  updateTemplate, // (id, templateData) => Promise
  deleteTemplate, // (id) => Promise
  getTemplate, // (id) => Promise<template>
  fetchTemplates, // () => Promise<template[]>
} = useEmailTemplates(); // or useSmsTemplates, usePopupTemplates, usePushTemplates
```

### `useSendTestTemplate` (`email-templates/hooks/useSendTestTemplate.js`)

```ts
const {
  availableLanguages, // Languages found in the template's content
  sendTest, // ({ templateId, email, language }) => Promise
} = useSendTestTemplate(template);
```

---

## Utilities

### `payloadGenerator.js`

Transforms wizard form data into the shape expected by the API.

| Function                                          | Purpose                                            |
| ------------------------------------------------- | -------------------------------------------------- |
| `generateEmailPayload(formData, isEdit)`          | Build email API payload                            |
| `generateSmsPayload(formData, isEdit)`            | Build SMS API payload                              |
| `generatePopupPayload(formData, isEdit)`          | Build popup API payload (includes full metadata)   |
| `generatePushPayload(formData, isEdit)`           | Build push API payload (includes metadata)         |
| `generateTemplatePayload(type, formData, isEdit)` | Dispatcher — picks the right generator by type     |
| `extractVariables(content)`                       | Extract `{{variable}}` placeholders from a string  |
| `validateTemplatePayload(type, payload)`          | Pre-submit validation; returns `{ valid, errors }` |

Image uploads (popup, push) are sent as `multipart/form-data`.

### `templateConstants.js`

Single source of truth for all enum-style values:

```js
import { TEMPLATE_TYPE, CAMPAIGN_CATEGORY, EMAIL_EVENT_TYPES } from './constants/templateConstants';
```

---

## Multilingual Support

All user-facing text fields (subject, content, title, body, message) are stored as objects keyed by locale:

```json
{
  "en": "Welcome to the platform!",
  "fr": "Bienvenue sur la plateforme!",
  "de": "Willkommen auf der Plattform!"
}
```

- Language tabs in the wizard allow switching context while editing.
- English (`en`) is treated as the required primary locale for validation.
- The test email feature lets you select which language variant to dispatch.
- Preview dialogs cycle through all available language versions.

---

## Validation

Validation runs client-side via `validateStep()` and `validateTemplatePayload()` before any API call.

| Template Type | Required Fields                                                      |
| ------------- | -------------------------------------------------------------------- |
| All           | `name`, `category`                                                   |
| Email         | `eventType`, `fromEmail`, `fromName`, `subject.en`, `htmlContent.en` |
| SMS           | `message.en` (+ character limit check)                               |
| Popup         | `width` ≥ minimum, `height` ≥ minimum                                |
| Push          | `title.en`                                                           |

Errors surface as field-level messages in the form and as toast notifications on API failures. API error messages are read from `error?.data?.error?.message` with a fallback to `error?.message`.
