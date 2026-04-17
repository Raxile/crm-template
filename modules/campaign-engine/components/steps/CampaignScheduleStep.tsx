import {
  Box,
  Typography,
  TextField,
  MenuItem,
  Switch,
  FormControlLabel,
  Alert,
  Button,
} from "@mui/material";
import React from "react";
import { DateTimePicker } from "@/components/ui/form-elements";
import { DripStep, StepProps } from "../../types";

const TIMEZONE_OPTIONS = [
  "UTC",
  "Player local time",
  "UTC+0 (London)",
  "UTC+1 (Berlin/Paris)",
  "UTC-5 (New York)",
  "UTC-8 (Los Angeles)",
];

const CampaignScheduleStep: React.FC<StepProps> = ({ formData, onChange }) => {
  const isDrip = formData.campaignType === "Drip sequence";

  const dripSteps: DripStep[] = formData.dripSteps || [];

  const addDripStep = () => {
    const newStep: DripStep = {
      label: `Day ${dripSteps.length * 3}`,
      delay: dripSteps.length * 3,
      time: "12:00:00",
      purpose: "",
    };
    const newSteps: DripStep[] = [...dripSteps, newStep];
    onChange("dripSteps", newSteps);
  };

  const updateDripStep = (
    index: number,
    key: keyof DripStep,
    value: string | number,
  ) => {
    const updated: DripStep[] = [...dripSteps];
    updated[index] = {
      ...updated[index],
      [key]: value,
    } as DripStep;

    onChange("dripSteps", updated);
  };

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
      {/* Send Date & Time */}
      <Box>
        <DateTimePicker
          name="sendDateTime"
          label="Send Date & Time"
          value={formData.sendDateTime || ""}
          onChange={(e) => onChange("sendDateTime", e.target.value)}
        />

        <Alert sx={{ mt: 1 }} severity="info">
          Email: Tue/Thu morning • Push: evening • SMS: midday
        </Alert>
      </Box>

      {/* Timezone */}
      <Box>
        <TextField
          select
          fullWidth
          label="Time Zone"
          value={formData.timezone || "UTC"}
          onChange={(e) => onChange("timezone", e.target.value)}
          size="small"
        >
          {TIMEZONE_OPTIONS.map((tz) => (
            <MenuItem key={tz} value={tz}>
              {tz}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {/* Player Local Time */}
      <Box>
        <FormControlLabel
          control={
            <Switch
              checked={formData.playerLocalTime || false}
              onChange={(e) => onChange("playerLocalTime", e.target.checked)}
            />
          }
          label="Send in Player Local Time"
        />
      </Box>

      {/* Quiet Hours */}
      <Box>
        <FormControlLabel
          control={
            <Switch
              checked={formData.quietHours || false}
              onChange={(e) => onChange("quietHours", e.target.checked)}
            />
          }
          label="Enable Quiet Hours (22:00 – 08:00)"
        />
      </Box>

      {/* Expiry */}
      <Box>
        <DateTimePicker
          name="expiry"
          label="Campaign Expiry"
          value={formData.expiry || ""}
          onChange={(e) => onChange("expiry", e.target.value)}
        />
      </Box>

      {/* Max Sends */}
      <Box>
        <TextField
          fullWidth
          type="number"
          label="Max Sends Per Player"
          value={formData.maxSends || ""}
          onChange={(e) => onChange("maxSends", Number(e.target.value))}
          size="small"
        />
      </Box>

      {/* DRIP SEQUENCE */}
      {isDrip && (
        <Box sx={{ gridColumn: "1 / -1" }}>
          <Typography variant="subtitle2" sx={{ mb: 2 }}>
            Drip Sequence Steps
          </Typography>

          {dripSteps.map((step, index) => (
            <Box
              key={index}
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "1fr 1fr 1fr",
                },
                gap: 2,
                mb: 2,
              }}
            >
              <TextField
                fullWidth
                label="Label"
                value={step.label}
                onChange={(e) => updateDripStep(index, "label", e.target.value)}
                size="small"
              />

              <TextField
                fullWidth
                type="number"
                label="Delay (days)"
                value={step.delay}
                onChange={(e) =>
                  updateDripStep(index, "delay", Number(e.target.value))
                }
                size="small"
              />

              <TextField
                fullWidth
                label="Send Time (HH:MM:SS)"
                value={step.time}
                onChange={(e) => updateDripStep(index, "time", e.target.value)}
                size="small"
              />

              <TextField
                fullWidth
                sx={{ gridColumn: "1 / -1" }}
                label="Purpose"
                value={step.purpose}
                onChange={(e) =>
                  updateDripStep(index, "purpose", e.target.value)
                }
                size="small"
              />
            </Box>
          ))}

          <Button variant="outlined" onClick={addDripStep}>
            Add Step
          </Button>
        </Box>
      )}

      {/* Final Warning */}
      <Box sx={{ gridColumn: "1 / -1" }}>
        <Alert severity="warning">
          Ensure scheduling aligns with channel best practices and user time
          zones to maximize engagement.
        </Alert>
      </Box>
    </Box>
  );
};

export default CampaignScheduleStep;
