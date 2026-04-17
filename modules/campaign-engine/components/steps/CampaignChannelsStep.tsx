import {
  Box,
  Typography,
  Chip,
  Stack,
  TextField,
  MenuItem,
  Alert,
} from "@mui/material";
import React from "react";
import { StepProps } from "../../types";

const CHANNEL_OPTIONS = ["Email", "SMS", "Push", "In-app", "Retargeting"];

const EMAIL_PROVIDERS = ["SendGrid", "Mailgun"];
const SMS_PROVIDERS = ["Twilio", "MessageBird"];

const INAPP_FORMATS = ["Full-screen modal", "Bottom sheet", "Banner"];

const INAPP_TRIGGERS = [
  "On app open",
  "Real-time WebSocket",
  "On specific screen",
];

const RETARGETING_PLATFORMS = ["Google Ads", "Meta", "Both"];

const CampaignChannelsStep: React.FC<StepProps> = ({ formData, onChange }) => {
  const selectedChannels = formData.channels || [];

  const toggleChannel = (channel: string) => {
    if (selectedChannels.includes(channel)) {
      onChange(
        "channels",
        selectedChannels.filter((c) => c !== channel),
      );
    } else {
      onChange("channels", [...selectedChannels, channel]);
    }
  };

  const isSelected = (c: string) => selectedChannels.includes(c);

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          md: "1fr 1fr",
        },
        gap: 3,
      }}
    >
      {/* Channel Selection */}
      <Box sx={{ gridColumn: "1 / -1" }}>
        <Typography variant="subtitle2" sx={{ mb: 1 }}>
          Channels
        </Typography>

        <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
          {CHANNEL_OPTIONS.map((ch) => (
            <Chip
              key={ch}
              label={ch}
              clickable
              color={isSelected(ch) ? "primary" : "default"}
              variant={isSelected(ch) ? "filled" : "outlined"}
              onClick={() => toggleChannel(ch)}
            />
          ))}
        </Stack>
      </Box>

      {/* EMAIL */}
      {isSelected("Email") && (
        <>
          <Box>
            <TextField
              select
              fullWidth
              label="Email Provider"
              value={formData.emailProvider || ""}
              onChange={(e) => onChange("emailProvider", e.target.value)}
              size="small"
            >
              {EMAIL_PROVIDERS.map((p) => (
                <MenuItem key={p} value={p}>
                  {p}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          <Box>
            <TextField
              fullWidth
              label="From Address"
              placeholder="offers@brand.com"
              value={formData.emailFrom || ""}
              onChange={(e) => onChange("emailFrom", e.target.value)}
              size="small"
            />
          </Box>

          <Box sx={{ gridColumn: "1 / -1" }}>
            <TextField
              fullWidth
              label="Subject Line"
              value={formData.emailSubject || ""}
              onChange={(e) => onChange("emailSubject", e.target.value)}
              size="small"
            />
          </Box>

          <Box sx={{ gridColumn: "1 / -1" }}>
            <TextField
              fullWidth
              multiline
              minRows={3}
              label="Email Content"
              value={formData.emailContent || ""}
              onChange={(e) => onChange("emailContent", e.target.value)}
              size="small"
            />
          </Box>
        </>
      )}

      {/* SMS */}
      {isSelected("SMS") && (
        <>
          <Box>
            <TextField
              select
              fullWidth
              label="SMS Provider"
              value={formData.smsProvider || ""}
              onChange={(e) => onChange("smsProvider", e.target.value)}
              size="small"
            >
              {SMS_PROVIDERS.map((p) => (
                <MenuItem key={p} value={p}>
                  {p}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          <Box>
            <TextField
              fullWidth
              label="Sender ID"
              value={formData.smsSender || ""}
              onChange={(e) => onChange("smsSender", e.target.value)}
              size="small"
            />
          </Box>

          <Box sx={{ gridColumn: "1 / -1" }}>
            <TextField
              fullWidth
              multiline
              minRows={2}
              label="SMS Message"
              value={formData.smsBody || ""}
              onChange={(e) => onChange("smsBody", e.target.value)}
              size="small"
            />

            {formData.smsBody && (
              <Alert sx={{ mt: 1 }} severity="info">
                Characters: {formData.smsBody.length} / 160
              </Alert>
            )}
          </Box>
        </>
      )}

      {/* PUSH */}
      {isSelected("Push") && (
        <>
          <Box>
            <TextField
              fullWidth
              label="Push Title"
              value={formData.pushTitle || ""}
              onChange={(e) => onChange("pushTitle", e.target.value)}
              size="small"
            />
          </Box>

          <Box>
            <TextField
              fullWidth
              label="Push Body"
              value={formData.pushBody || ""}
              onChange={(e) => onChange("pushBody", e.target.value)}
              size="small"
            />
          </Box>

          <Box>
            <TextField
              fullWidth
              label="Deeplink URL"
              placeholder="app://offer/{{offer_code}}"
              value={formData.pushLink || ""}
              onChange={(e) => onChange("pushLink", e.target.value)}
              size="small"
            />
          </Box>

          <Box>
            <TextField
              fullWidth
              label="Player Specific Offer"
              placeholder="None / Top game / Personalised bonus"
              value={formData.pushOffer || ""}
              onChange={(e) => onChange("pushOffer", e.target.value)}
              size="small"
            />
          </Box>
        </>
      )}

      {/* IN-APP */}
      {isSelected("In-app") && (
        <>
          <Box>
            <TextField
              select
              fullWidth
              label="Format"
              value={formData.inappFormat || ""}
              onChange={(e) => onChange("inappFormat", e.target.value)}
              size="small"
            >
              {INAPP_FORMATS.map((f) => (
                <MenuItem key={f} value={f}>
                  {f}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          <Box>
            <TextField
              select
              fullWidth
              label="Trigger"
              value={formData.inappTrigger || ""}
              onChange={(e) => onChange("inappTrigger", e.target.value)}
              size="small"
            >
              {INAPP_TRIGGERS.map((t) => (
                <MenuItem key={t} value={t}>
                  {t}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          <Box sx={{ gridColumn: "1 / -1" }}>
            <TextField
              fullWidth
              multiline
              minRows={3}
              label="In-app Content"
              value={formData.inappContent || ""}
              onChange={(e) => onChange("inappContent", e.target.value)}
              size="small"
            />
          </Box>
        </>
      )}

      {/* RETARGETING */}
      {isSelected("Retargeting") && (
        <>
          <Box>
            <TextField
              select
              fullWidth
              label="Platform"
              value={formData.retargetPlatform || ""}
              onChange={(e) => onChange("retargetPlatform", e.target.value)}
              size="small"
            >
              {RETARGETING_PLATFORMS.map((p) => (
                <MenuItem key={p} value={p}>
                  {p}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          <Box>
            <TextField
              fullWidth
              label="Audience Sync"
              placeholder="Hashed email / Custom audience"
              value={formData.retargetSync || ""}
              onChange={(e) => onChange("retargetSync", e.target.value)}
              size="small"
            />
          </Box>
        </>
      )}
    </Box>
  );
};

export default CampaignChannelsStep;
