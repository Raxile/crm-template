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
import Chip from "@mui/material/Chip";
import { useTheme } from "@mui/material/styles";

import { CommonRadioGroup, FormWrapper } from "@/components/ui/form-elements";
import DemoSection from "../_shared/DemoSection";

const PLAN_OPTIONS = [
  { label: "Starter — Free forever", value: "starter" },
  { label: "Pro — $12 / month", value: "pro" },
  { label: "Enterprise — Custom pricing", value: "enterprise" },
];

const GENDER_OPTIONS = [
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
  { label: "Prefer not to say", value: "other" },
];

const RATING_OPTIONS = [
  { label: "1 star", value: "1" },
  { label: "2 stars", value: "2" },
  { label: "3 stars", value: "3" },
  { label: "4 stars", value: "4" },
  { label: "5 stars", value: "5" },
];

const DISABLED_OPTIONS = [
  { label: "Option A", value: "a" },
  { label: "Option B (disabled)", value: "b", disabled: true },
  { label: "Option C", value: "c" },
];

const schema = z.object({
  plan: z.string().min(1, "Please select a plan"),
  gender: z.string().min(1, "Please select a gender"),
  rating: z.string().min(1, "Please rate your experience"),
});

type FormValues = z.infer<typeof schema>;

// ── Custom label render ───────────────────────────────────────────────────────

const PLAN_OPTIONS_CUSTOM = [
  {
    value: "starter",
    label: (
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <span>Starter</span>
        <Chip label="Free" size="small" color="success" />
      </Box>
    ),
  },
  {
    value: "pro",
    label: (
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <span>Pro</span>
        <Chip label="Popular" size="small" color="primary" />
      </Box>
    ),
  },
  {
    value: "enterprise",
    label: (
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <span>Enterprise</span>
        <Chip label="Custom" size="small" color="warning" />
      </Box>
    ),
  },
];

export default function RadioDemo() {
  const theme = useTheme();
  const methods = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { plan: "", gender: "", rating: "" },
  });

  const { control, formState: { errors, isSubmitting, isSubmitSuccessful } } = methods;

  const onSubmit = async (data: FormValues) => {
    await new Promise((r) => setTimeout(r, 800));
    console.log("Submitted:", data);
  };

  return (
    <Box sx={{ maxWidth: 720, mx: "auto", py: 5, px: 3 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
        CommonRadioGroup
      </Typography>
      <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: 4 }}>
        Vertical · Horizontal · Custom labels · Disabled options
      </Typography>

      <DemoSection title="Vertical layout (default)">
        <CommonRadioGroup
          name="demo-plan"
          label="Select a plan"
          options={PLAN_OPTIONS}
        />
      </DemoSection>

      <DemoSection title="Horizontal layout">
        <CommonRadioGroup
          name="demo-gender"
          label="Gender"
          options={GENDER_OPTIONS}
          row
        />
      </DemoSection>

      <DemoSection title="Horizontal — 5-point rating">
        <CommonRadioGroup
          name="demo-rating"
          label="Rate your experience"
          options={RATING_OPTIONS}
          row
        />
      </DemoSection>

      <DemoSection title="Custom label rendering (ReactNode)">
        <CommonRadioGroup
          name="demo-custom"
          label="Pricing plan"
          options={PLAN_OPTIONS_CUSTOM}
        />
      </DemoSection>

      <DemoSection title="With disabled option">
        <CommonRadioGroup
          name="demo-disabled"
          label="Choose an option"
          options={DISABLED_OPTIONS}
        />
      </DemoSection>

      <DemoSection title="Error state">
        <CommonRadioGroup
          name="demo-error"
          label="Required selection"
          options={PLAN_OPTIONS}
          error
          helperText="Please select an option"
        />
      </DemoSection>

      <DemoSection title="Fully disabled">
        <CommonRadioGroup
          name="demo-all-disabled"
          label="Disabled group"
          options={PLAN_OPTIONS}
          value="pro"
          disabled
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
              name="plan"
              control={control}
              render={({ field }) => (
                <CommonRadioGroup
                  name={field.name}
                  label="Select your plan *"
                  options={PLAN_OPTIONS_CUSTOM}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={!!errors.plan}
                  helperText={errors.plan?.message}
                />
              )}
            />

            <Controller
              name="gender"
              control={control}
              render={({ field }) => (
                <CommonRadioGroup
                  name={field.name}
                  label="Gender *"
                  options={GENDER_OPTIONS}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  row
                  error={!!errors.gender}
                  helperText={errors.gender?.message}
                />
              )}
            />

            <Controller
              name="rating"
              control={control}
              render={({ field }) => (
                <CommonRadioGroup
                  name={field.name}
                  label="Experience rating *"
                  options={RATING_OPTIONS}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  row
                  error={!!errors.rating}
                  helperText={errors.rating?.message}
                />
              )}
            />

            <Button type="submit" variant="contained" disabled={isSubmitting}>
              Submit
            </Button>
          </Stack>
        </FormWrapper>
      </DemoSection>
    </Box>
  );
}
