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
import EmailIcon from "@mui/icons-material/Email";
import SearchIcon from "@mui/icons-material/Search";
import { useTheme } from "@mui/material/styles";

import {
  CommonInput,
  FormWrapper,
  FormField,
} from "@/components/ui/form-elements";
import DemoSection from "../_shared/DemoSection";

// ── Zod schema ────────────────────────────────────────────────────────────────

const schema = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .max(20, "Username must be at most 20 characters"),
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters"),
  age: z
    .string()
    .refine((v) => !v || !isNaN(Number(v)), "Must be a number")
    .refine((v) => !v || Number(v) >= 18, "Must be 18 or older"),
  bio: z.string().max(200, "Bio must be at most 200 characters").optional(),
  search: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

// ── component ─────────────────────────────────────────────────────────────────

export default function InputDemo() {
  const theme = useTheme();
  const methods = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { username: "", email: "", password: "", age: "", bio: "", search: "" },
  });

  const { control, formState: { errors, isSubmitting, isSubmitSuccessful } } = methods;

  const onSubmit = async (data: FormValues) => {
    await new Promise((r) => setTimeout(r, 1200));
    console.log("Submitted:", data);
  };

  return (
    <Box sx={{ maxWidth: 720, mx: "auto", py: 5, px: 3 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
        CommonInput
      </Typography>
      <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: 4 }}>
        Text · Password · Number · Prefix/Suffix · Clear · Debounce · Multiline
      </Typography>

      {/* ── 1. Basic ── */}
      <DemoSection title="Basic usage">
        <CommonInput name="demo-basic" label="Full Name" placeholder="Enter your name" />
      </DemoSection>

      {/* ── 2. Prefix / suffix ── */}
      <DemoSection title="Prefix & suffix icons">
        <Stack direction="row" sx={{ gap: 2, flexWrap: "wrap" }}>
          <CommonInput
            name="demo-email"
            label="Email"
            type="email"
            prefix={<EmailIcon sx={{ fontSize: 18 }} />}
          />
          <CommonInput
            name="demo-search"
            label="Search"
            type="search"
            prefix={<SearchIcon sx={{ fontSize: 18 }} />}
            showClear
          />
        </Stack>
      </DemoSection>

      {/* ── 3. Password ── */}
      <DemoSection title="Password with toggle">
        <CommonInput name="demo-pw" label="Password" type="password" />
      </DemoSection>

      {/* ── 4. Error state ── */}
      <DemoSection title="Error state">
        <CommonInput
          name="demo-err"
          label="Username"
          defaultValue="taken_user"
          error
          helperText="Username already taken"
        />
      </DemoSection>

      {/* ── 5. Disabled ── */}
      <DemoSection title="Disabled state">
        <CommonInput
          name="demo-disabled"
          label="Read-only field"
          value="Cannot be changed"
          disabled
        />
      </DemoSection>

      {/* ── 6. Multiline ── */}
      <DemoSection title="Multiline (textarea)">
        <CommonInput
          name="demo-multi"
          label="Notes"
          multiline
          rows={3}
          placeholder="Write something…"
        />
      </DemoSection>

      {/* ── 7. Debounce ── */}
      <DemoSection title="Debounced search (300 ms)">
        <Controller
          name="search"
          control={control}
          render={({ field }) => (
            <CommonInput
              {...field}
              label="Search players"
              type="search"
              prefix={<SearchIcon sx={{ fontSize: 18 }} />}
              showClear
              debounceMs={300}
              onDebouncedChange={(v) => console.log("Debounced:", v)}
            />
          )}
        />
      </DemoSection>

      <Divider sx={{ my: 4 }} />

      {/* ── 8. Full RHF form with Zod ── */}
      <DemoSection title="React Hook Form + Zod validation">
        <FormWrapper methods={methods} onSubmit={onSubmit} loading={isSubmitting}>
          <Stack sx={{ gap: 2.5 }}>
            {isSubmitSuccessful && (
              <Alert severity="success">Form submitted successfully!</Alert>
            )}

            <Stack direction="row" sx={{ gap: 2 }}>
              <FormField sx={{ flex: 1 }}>
                <Controller
                  name="username"
                  control={control}
                  render={({ field }) => (
                    <CommonInput
                      {...field}
                      label="Username"
                      required
                      error={!!errors.username}
                      helperText={errors.username?.message}
                      showClear
                    />
                  )}
                />
              </FormField>
              <FormField sx={{ flex: 1 }}>
                <Controller
                  name="age"
                  control={control}
                  render={({ field }) => (
                    <CommonInput
                      {...field}
                      label="Age"
                      type="number"
                      error={!!errors.age}
                      helperText={errors.age?.message}
                    />
                  )}
                />
              </FormField>
            </Stack>

            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <CommonInput
                  {...field}
                  label="Email"
                  type="email"
                  required
                  prefix={<EmailIcon sx={{ fontSize: 18 }} />}
                  error={!!errors.email}
                  helperText={errors.email?.message}
                />
              )}
            />

            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <CommonInput
                  {...field}
                  label="Password"
                  type="password"
                  required
                  error={!!errors.password}
                  helperText={errors.password?.message}
                />
              )}
            />

            <FormField loading>
              <CommonInput name="skeleton-demo" label="Skeleton placeholder" />
            </FormField>

            <Controller
              name="bio"
              control={control}
              render={({ field }) => (
                <CommonInput
                  {...field}
                  label="Bio"
                  multiline
                  rows={3}
                  error={!!errors.bio}
                  helperText={errors.bio?.message ?? "Max 200 characters"}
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
