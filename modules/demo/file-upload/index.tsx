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
  CommonFileUpload,
  FormWrapper,
  type FileItem,
} from "@/components/ui/form-elements";
import DemoSection from "../_shared/DemoSection";

const schema = z.object({
  avatar: z
    .array(z.custom<FileItem>())
    .min(1, "Profile photo is required")
    .max(1, "Upload a single photo"),
  documents: z
    .array(z.custom<FileItem>())
    .min(1, "Upload at least one document"),
});

type FormValues = z.infer<typeof schema>;

export default function FileUploadDemo() {
  const theme = useTheme();
  const methods = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { avatar: [], documents: [] },
  });

  const { control, formState: { errors, isSubmitting, isSubmitSuccessful } } = methods;

  const onSubmit = async (data: FormValues) => {
    await new Promise((r) => setTimeout(r, 1000));
    console.log("Submitted:", data.avatar.length, "avatar,", data.documents.length, "docs");
  };

  return (
    <Box sx={{ maxWidth: 720, mx: "auto", py: 5, px: 3 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
        CommonFileUpload
      </Typography>
      <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: 4 }}>
        Drag & drop · Image preview · File validation · Multiple files · Remove
      </Typography>

      <DemoSection title="Single image upload with preview">
        <CommonFileUpload
          name="demo-image"
          label="Profile photo"
          accept="image/*"
          maxSizeBytes={5 * 1024 * 1024}
        />
      </DemoSection>

      <DemoSection title="Multiple files (max 3)">
        <CommonFileUpload
          name="demo-multi"
          label="Supporting documents"
          multiple
          maxFiles={3}
          accept=".pdf,.doc,.docx"
          maxSizeBytes={10 * 1024 * 1024}
          helperText="PDF, DOC, DOCX · Max 10 MB each · Up to 3 files"
        />
      </DemoSection>

      <DemoSection title="Size validation (max 100 KB — upload a large file to trigger)">
        <CommonFileUpload
          name="demo-size"
          label="Tiny file only"
          maxSizeBytes={100 * 1024}
        />
      </DemoSection>

      <DemoSection title="Error state">
        <CommonFileUpload
          name="demo-err"
          label="Required document"
          error
          helperText="Please upload the required document"
        />
      </DemoSection>

      <DemoSection title="Disabled state">
        <CommonFileUpload
          name="demo-disabled"
          label="Upload disabled"
          disabled
          helperText="Uploads are not available"
        />
      </DemoSection>

      <Divider sx={{ my: 4 }} />

      <DemoSection title="React Hook Form + Zod validation">
        <FormWrapper methods={methods} onSubmit={onSubmit} loading={isSubmitting}>
          <Stack sx={{ gap: 3 }}>
            {isSubmitSuccessful && (
              <Alert severity="success">Files submitted successfully!</Alert>
            )}

            <Controller
              name="avatar"
              control={control}
              render={({ field }) => (
                <CommonFileUpload
                  name={field.name}
                  label="Profile photo *"
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  accept="image/*"
                  maxSizeBytes={5 * 1024 * 1024}
                  error={!!errors.avatar}
                  helperText={
                    errors.avatar?.message ?? "JPEG, PNG, WebP · Max 5 MB"
                  }
                />
              )}
            />

            <Controller
              name="documents"
              control={control}
              render={({ field }) => (
                <CommonFileUpload
                  name={field.name}
                  label="Supporting documents *"
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  multiple
                  maxFiles={5}
                  accept=".pdf,.doc,.docx"
                  maxSizeBytes={10 * 1024 * 1024}
                  error={!!errors.documents}
                  helperText={
                    errors.documents?.message ?? "PDF, DOC · Max 10 MB · Up to 5 files"
                  }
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
