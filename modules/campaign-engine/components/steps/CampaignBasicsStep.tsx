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

const CAMPAIGN_TYPES = [
  "One-shot broadcast",
  "Triggered / event-based",
  "Drip sequence",
  "A/B test",
  "Recurring",
];

const STATUS_OPTIONS = ["Draft", "Active", "Paused", "Archived"];

const KAFKA_EVENTS = [
  "player.deposit",
  "player.first_deposit",
  "player.game_played",
  "player.bonus_claimed",
  "player.withdrawal",
  "player.vip_upgrade",
  "player.inactivity_7d",
  "player.inactivity_30d",
];

const COOLDOWN_OPTIONS = [
  "No cooldown",
  "1 hour",
  "24 hours",
  "7 days",
  "30 days",
];

const RECURRENCE_OPTIONS = [
  "Weekly — Monday",
  "Weekly — Friday",
  "Monthly — 1st",
  "Monthly — last day",
  "Custom (cron)",
];

const AUDIENCE_REFRESH = ["Dynamic", "Static"];

const CampaignBasicsStep: React.FC<StepProps> = ({ formData, onChange }) => {
  const isTriggered = formData.campaignType === "Triggered / event-based";

  const isRecurring = formData.campaignType === "Recurring";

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
      {/* Campaign Name */}
      <Box sx={{ gridColumn: "1 / -1" }}>
        <TextField
          fullWidth
          label="Campaign Name"
          placeholder="Welcome bonus — new depositors May 2025"
          value={formData.campaignName || ""}
          onChange={(e) => onChange("campaignName", e.target.value)}
          size="small"
        />
      </Box>

      {/* Campaign Type */}
      <Box sx={{ gridColumn: "1 / -1" }}>
        <Typography variant="subtitle2" sx={{ mb: 1 }}>
          Campaign Type
        </Typography>

        <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
          {CAMPAIGN_TYPES.map((type) => (
            <Chip
              key={type}
              label={type}
              clickable
              color={formData.campaignType === type ? "primary" : "default"}
              variant={formData.campaignType === type ? "filled" : "outlined"}
              onClick={() => onChange("campaignType", type)}
            />
          ))}
        </Stack>
      </Box>

      {/* Status */}
      <Box>
        <TextField
          select
          fullWidth
          label="Status"
          value={formData.status || "Draft"}
          onChange={(e) => onChange("status", e.target.value)}
          size="small"
        >
          {STATUS_OPTIONS.map((status) => (
            <MenuItem key={status} value={status}>
              {status}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {/* Campaign Owner */}
      <Box>
        <TextField
          fullWidth
          label="Campaign Owner (Email)"
          value={formData.owner || ""}
          onChange={(e) => onChange("owner", e.target.value)}
          size="small"
        />
      </Box>

      {/* Triggered Fields */}
      {isTriggered && (
        <>
          <Box>
            <TextField
              select
              fullWidth
              label="Kafka Trigger Event"
              value={formData.kafkaEvent || ""}
              onChange={(e) => onChange("kafkaEvent", e.target.value)}
              size="small"
            >
              {KAFKA_EVENTS.map((event) => (
                <MenuItem key={event} value={event}>
                  {event}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          <Box>
            <TextField
              select
              fullWidth
              label="Cooldown Period"
              value={formData.cooldown || ""}
              onChange={(e) => onChange("cooldown", e.target.value)}
              size="small"
            >
              {COOLDOWN_OPTIONS.map((c) => (
                <MenuItem key={c} value={c}>
                  {c}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          {formData.kafkaEvent === "player.deposit" && (
            <Box sx={{ gridColumn: "1 / -1" }}>
              <Alert severity="warning">
                Recommended minimum cooldown: 24 hours to avoid spam.
              </Alert>
            </Box>
          )}
        </>
      )}

      {/* Recurring Fields */}
      {isRecurring && (
        <>
          <Box>
            <TextField
              select
              fullWidth
              label="Recurrence"
              value={formData.recurrence || ""}
              onChange={(e) => onChange("recurrence", e.target.value)}
              size="small"
            >
              {RECURRENCE_OPTIONS.map((r) => (
                <MenuItem key={r} value={r}>
                  {r}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          <Box>
            <TextField
              select
              fullWidth
              label="Audience Refresh"
              value={formData.audienceRefresh || "Dynamic"}
              onChange={(e) => onChange("audienceRefresh", e.target.value)}
              size="small"
            >
              {AUDIENCE_REFRESH.map((a) => (
                <MenuItem key={a} value={a}>
                  {a}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          <Box sx={{ gridColumn: "1 / -1" }}>
            {formData.audienceRefresh === "Static" && (
              <Alert severity="info">
                Static audience will not update on future runs.
              </Alert>
            )}
          </Box>
        </>
      )}

      {/* Internal Description */}
      <Box sx={{ gridColumn: "1 / -1" }}>
        <TextField
          fullWidth
          multiline
          minRows={3}
          label="Internal Description"
          placeholder="What is this campaign trying to achieve?"
          value={formData.description || ""}
          onChange={(e) => onChange("description", e.target.value)}
          size="small"
        />
      </Box>

      {/* Tags */}
      <Box sx={{ gridColumn: "1 / -1" }}>
        <TextField
          fullWidth
          label="Tags (comma separated)"
          placeholder="retention, vip, q2-2025"
          value={formData.tags || ""}
          onChange={(e) => onChange("tags", e.target.value)}
          size="small"
        />
      </Box>
    </Box>
  );
};

export default CampaignBasicsStep;
