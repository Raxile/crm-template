"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Alert from "@mui/material/Alert";
import { useTheme } from "@mui/material/styles";

import {
  CommonCheckbox,
  CommonCheckboxGroup,
  FormWrapper,
} from "@/components/ui/form-elements";
import DemoSection from "../_shared/DemoSection";

const PERMISSIONS: { label: string; value: string }[] = [
  { label: "View dashboard", value: "view_dashboard" },
  { label: "Edit segments", value: "edit_segments" },
  { label: "Manage campaigns", value: "manage_campaigns" },
  { label: "Export data", value: "export_data" },
  { label: "Manage users", value: "manage_users" },
];

const NOTIFICATION_CHANNELS = [
  { label: "Email", value: "email" },
  { label: "SMS", value: "sms" },
  { label: "Push notifications", value: "push" },
  { label: "Slack (enterprise only)", value: "slack", disabled: true },
];

const schema = z.object({
  terms: z.boolean().refine((v) => v, "You must accept the terms"),
  marketing: z.boolean().optional(),
  permissions: z.array(z.string()).min(1, "Select at least one permission"),
  notifications: z.array(z.string()).min(1, "Select at least one channel"),
});

type FormValues = z.infer<typeof schema>;

export default function CheckboxDemo() {
  const theme = useTheme();
  const methods = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      terms: false,
      marketing: false,
      permissions: [],
      notifications: [],
    },
  });

  const { control, formState: { errors, isSubmitting, isSubmitSuccessful } } = methods;

  const onSubmit = async (data: FormValues) => {
    await new Promise((r) => setTimeout(r, 800));
    console.log("Submitted:", data);
  };

  return (
    <Box sx={{ maxWidth: 720, mx: "auto", py: 5, px: 3 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
        CommonCheckbox & CommonCheckboxGroup
      </Typography>
      <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: 4 }}>
        Single · Group · Indeterminate · Select-all · Row layout
      </Typography>

      <DemoSection title="Single checkbox">
        <CommonCheckbox name="demo-single" label="I agree to the terms" />
      </DemoSection>

      <DemoSection title="Error & disabled states">
        <Stack sx={{ gap: 1 }}>
          <CommonCheckbox
            name="demo-error"
            label="Accept required terms"
            error
            helperText="You must accept the terms to continue"
          />
          <CommonCheckbox
            name="demo-dis"
            label="Disabled checkbox"
            checked
            disabled
          />
        </Stack>
      </DemoSection>

      <DemoSection title="Checkbox group — vertical">
        <CommonCheckboxGroup
          name="demo-perms"
          label="Permissions"
          options={PERMISSIONS}
        />
      </DemoSection>

      <DemoSection title="Checkbox group — horizontal row">
        <CommonCheckboxGroup
          name="demo-notif"
          label="Notification channels"
          options={NOTIFICATION_CHANNELS}
          row
        />
      </DemoSection>

      <DemoSection title="Group with Select All + indeterminate state" badge="Indeterminate">
        <CommonCheckboxGroup
          name="demo-all"
          label="Permissions (with select all)"
          options={PERMISSIONS}
          showSelectAll
        />
      </DemoSection>

      <DemoSection title="Error state on group">
        <CommonCheckboxGroup
          name="demo-err-group"
          label="Required permissions"
          options={PERMISSIONS}
          error
          helperText="Select at least one permission"
        />
      </DemoSection>

      <Divider sx={{ my: 4 }} />

      <DemoSection title="React Hook Form + Zod validation">
        <FormWrapper methods={methods} onSubmit={onSubmit} loading={isSubmitting}>
          <Stack sx={{ gap: 3 }}>
            {isSubmitSuccessful && (
              <Alert severity="success">Form submitted successfully!</Alert>
            )}

            <Controller
              name="permissions"
              control={control}
              render={({ field }) => (
                <CommonCheckboxGroup
                  name={field.name}
                  label="User permissions *"
                  options={PERMISSIONS}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  showSelectAll
                  error={!!errors.permissions}
                  helperText={errors.permissions?.message}
                />
              )}
            />

            <Controller
              name="notifications"
              control={control}
              render={({ field }) => (
                <CommonCheckboxGroup
                  name={field.name}
                  label="Notification channels *"
                  options={NOTIFICATION_CHANNELS}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  row
                  error={!!errors.notifications}
                  helperText={errors.notifications?.message}
                />
              )}
            />

            <Stack sx={{ gap: 1 }}>
              <Controller
                name="terms"
                control={control}
                render={({ field }) => (
                  <CommonCheckbox
                    name={field.name}
                    label="I accept the terms and conditions *"
                    checked={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    error={!!errors.terms}
                    helperText={errors.terms?.message}
                  />
                )}
              />
              <Controller
                name="marketing"
                control={control}
                render={({ field }) => (
                  <CommonCheckbox
                    name={field.name}
                    label="Send me marketing updates (optional)"
                    checked={field.value ?? false}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                  />
                )}
              />
            </Stack>

            <Button type="submit" variant="contained" disabled={isSubmitting}>
              Submit
            </Button>
          </Stack>
        </FormWrapper>
      </DemoSection>
    </Box>
  );
}
