"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Alert from "@mui/material/Alert";
import Avatar from "@mui/material/Avatar";
import { useTheme } from "@mui/material/styles";

import {
  CommonSelect,
  FormWrapper,
  FormField,
  type SelectOption,
} from "@/components/ui/form-elements";
import DemoSection from "../_shared/DemoSection";

// ── Options ───────────────────────────────────────────────────────────────────

const COUNTRIES: SelectOption[] = [
  { label: "United States", value: "us" },
  { label: "United Kingdom", value: "uk" },
  { label: "Germany", value: "de" },
  { label: "France", value: "fr" },
  { label: "Japan", value: "jp" },
  { label: "Australia", value: "au" },
  { label: "Canada", value: "ca" },
];

const SKILLS: SelectOption[] = [
  { label: "TypeScript", value: "ts" },
  { label: "React", value: "react" },
  { label: "Node.js", value: "node" },
  { label: "Python", value: "python" },
  { label: "Go", value: "go" },
  { label: "Rust", value: "rust" },
  { label: "Docker", value: "docker" },
];

const ROLES: SelectOption[] = [
  { label: "Admin", value: "admin" },
  { label: "Manager", value: "manager" },
  { label: "Analyst", value: "analyst" },
  { label: "Support", value: "support" },
  { label: "Developer", value: "dev", disabled: true },
];

const schema = z.object({
  country: z.string().min(1, "Country is required"),
  skills: z.array(z.string()).min(1, "Select at least one skill"),
  role: z.string().min(1, "Role is required"),
});

type FormValues = z.infer<typeof schema>;

// ── Async simulation ──────────────────────────────────────────────────────────

const ALL_USERS: SelectOption[] = [
  { label: "Alice Johnson", value: 1 },
  { label: "Bob Smith", value: 2 },
  { label: "Carol Williams", value: 3 },
  { label: "David Brown", value: 4 },
];

export default function SelectDemo() {
  const theme = useTheme();
  const [asyncOptions, setAsyncOptions] = useState<SelectOption[]>([]);
  const [asyncLoading, setAsyncLoading] = useState(false);

  const handleAsyncInput = async (query: string) => {
    setAsyncLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setAsyncOptions(
      ALL_USERS.filter((u) =>
        u.label.toLowerCase().includes(query.toLowerCase())
      )
    );
    setAsyncLoading(false);
  };

  const methods = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { country: "", skills: [], role: "" },
  });

  const { control, formState: { errors, isSubmitting, isSubmitSuccessful } } = methods;

  const onSubmit = async (data: FormValues) => {
    await new Promise((r) => setTimeout(r, 1000));
    console.log("Submitted:", data);
  };

  return (
    <Box sx={{ maxWidth: 720, mx: "auto", py: 5, px: 3 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
        CommonSelect
      </Typography>
      <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: 4 }}>
        Single · Multi · Searchable · Async · Custom render · Disabled options
      </Typography>

      <DemoSection title="Basic single select">
        <CommonSelect name="demo-country" label="Country" options={COUNTRIES} />
      </DemoSection>

      <DemoSection title="Multi-select with chips">
        <CommonSelect
          name="demo-skills"
          label="Skills"
          options={SKILLS}
          multiple
          placeholder="Pick skills…"
        />
      </DemoSection>

      <DemoSection title="Disabled options & disabled state">
        <Stack sx={{ gap: 2 }}>
          <CommonSelect
            name="demo-role"
            label="Role (Developer disabled)"
            options={ROLES}
          />
          <CommonSelect
            name="demo-dis"
            label="Disabled select"
            options={COUNTRIES}
            disabled
          />
        </Stack>
      </DemoSection>

      <DemoSection title="Async search (type to search users)" badge="Async">
        <CommonSelect
          name="demo-async"
          label="Assign to user"
          options={asyncOptions}
          loading={asyncLoading}
          onInputChange={handleAsyncInput}
          noOptionsText="Type to search…"
        />
      </DemoSection>

      <DemoSection title="Custom option renderer">
        <CommonSelect
          name="demo-custom"
          label="Select user"
          options={ALL_USERS}
          renderOption={(opt) => (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Avatar sx={{ width: 24, height: 24, fontSize: "0.75rem" }}>
                {String(opt.label).charAt(0)}
              </Avatar>
              <Typography variant="body2">{opt.label}</Typography>
            </Box>
          )}
        />
      </DemoSection>

      <DemoSection title="Error state">
        <CommonSelect
          name="demo-err"
          label="Country"
          options={COUNTRIES}
          error
          helperText="Country is required"
        />
      </DemoSection>

      <Divider sx={{ my: 4 }} />

      <DemoSection title="React Hook Form + Zod validation">
        <FormWrapper methods={methods} onSubmit={onSubmit} loading={isSubmitting}>
          <Stack sx={{ gap: 2.5 }}>
            {isSubmitSuccessful && (
              <Alert severity="success">Form submitted successfully!</Alert>
            )}

            <FormField loading={asyncLoading}>
              <Controller
                name="country"
                control={control}
                render={({ field }) => (
                  <CommonSelect
                    name={field.name}
                    label="Country"
                    required
                    options={COUNTRIES}
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    error={!!errors.country}
                    helperText={errors.country?.message}
                  />
                )}
              />
            </FormField>

            <Controller
              name="skills"
              control={control}
              render={({ field }) => (
                <CommonSelect
                  name={field.name}
                  label="Skills"
                  required
                  options={SKILLS}
                  value={field.value}
                  onChange={(v) => field.onChange(v ?? [])}
                  onBlur={field.onBlur}
                  multiple
                  error={!!errors.skills}
                  helperText={errors.skills?.message}
                />
              )}
            />

            <Controller
              name="role"
              control={control}
              render={({ field }) => (
                <CommonSelect
                  name={field.name}
                  label="Role"
                  required
                  options={ROLES}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={!!errors.role}
                  helperText={errors.role?.message}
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
