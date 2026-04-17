import {
  Box,
  TextField,
  MenuItem,
  Typography,
  Divider,
  Switch,
  FormControlLabel,
  Chip,
  Stack,
} from "@mui/material";
import React from "react";
import { BonusFormData } from "../../hooks/useWizardForm";

const ROLES = [
  "Operator",
  "Senior Operator",
  "Compliance Manager",
  "System Admin",
];

const CHANNELS = ["Email", "SMS", "Push Notification", "In-App Message", "All"];

const Section = ({ title }: { title: string }) => (
  <Box sx={{ gridColumn: "1 / -1", mt: 2 }}>
    <Typography sx={{ fontWeight: 600, mb: 1 }}>
      {title}
    </Typography>
    <Divider />
  </Box>
);

const Pill = ({ label, color }: { label: string; color: string }) => (
  <Box
    sx={{
      px: 1.5,
      py: 0.5,
      borderRadius: 10,
      fontSize: 12,
      background: color,
      color: "#fff",
    }}
  >
    {label}
  </Box>
);

const BonusLifecycleConfig = ({
  formData,
  onChange,
}: {
  formData: BonusFormData;
  onChange: (key: keyof BonusFormData, value: BonusFormData[keyof BonusFormData]) => void;
}) => {
  const toggleChip = (value: string) => {
    const current = formData.channels || [];
    const exists = current.includes(value);
    const updated = exists
      ? current.filter((v) => v !== value)
      : [...current, value];
    onChange("channels", updated);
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
      {/* SECTION 1 */}
      <Section title="State Machine Overview" />

      <Box sx={{ gridColumn: "1 / -1" }}>
        <Stack direction="row" sx={{ gap: 1, alignItems: "center", flexWrap: "wrap" }}>
          <Pill label="CREATED" color="#9e9e9e" />
          <span>→</span>
          <Pill label="AWARDED" color="#1976d2" />
          <span>→</span>
          <Pill label="ACTIVE (wagering in progress)" color="#ed6c02" />
          <span>→</span>
          <Pill label="COMPLETED" color="#2e7d32" />
        </Stack>

        <Stack direction="row" sx={{ gap: 1, mt: 2 }}>
          <Pill label="EXPIRED" color="#d32f2f" />
          <Pill label="FORFEITED" color="#d32f2f" />
          <Pill label="VOIDED" color="#d32f2f" />
        </Stack>
      </Box>

      {/* SECTION 2 */}
      <Section title="Timing Configuration" />

      <TextField
        label="Expiry Period"
        size="small"
        value={formData.expiryDays || ""}
        onChange={(e) => onChange("expiryDays", e.target.value)}
        slotProps={{ input: { endAdornment: <span>days</span> } }}
        helperText="Starts from AWARDED state. Bonus auto-transitions to EXPIRED if unused."
      />

      <TextField
        label="Wagering Deadline"
        size="small"
        value={formData.wageringDeadline || ""}
        onChange={(e) => onChange("wageringDeadline", e.target.value)}
        slotProps={{ input: { endAdornment: <span>days</span> } }}
      />

      <TextField
        label="Auto-Void After Inactivity"
        size="small"
        value={formData.inactivityVoid || ""}
        onChange={(e) => onChange("inactivityVoid", e.target.value)}
        slotProps={{ input: { endAdornment: <span>days</span> } }}
      />

      <TextField
        select
        label="Clock Start Event"
        size="small"
        value={formData.clockStart || ""}
        onChange={(e) => onChange("clockStart", e.target.value)}
      >
        <MenuItem value="awarded">Bonus awarded</MenuItem>
        <MenuItem value="bet">First bet placed</MenuItem>
        <MenuItem value="login">First login after award</MenuItem>
      </TextField>

      <TextField
        label="Grace Period on Expiry"
        size="small"
        value={formData.graceHours || ""}
        onChange={(e) => onChange("graceHours", e.target.value)}
        slotProps={{ input: { endAdornment: <span>hours</span> } }}
      />

      {/* SECTION 3 */}
      <Section title="Audit Logging" />

      <FormControlLabel
        control={
          <Switch
            checked={formData.logTransitions ?? true}
            onChange={(e) => onChange("logTransitions", e.target.checked)}
          />
        }
        label="Log all state transitions"
      />

      <FormControlLabel
        control={
          <Switch
            checked={formData.logOverrides ?? true}
            onChange={(e) => onChange("logOverrides", e.target.checked)}
          />
        }
        label="Log operator override events"
      />

      <FormControlLabel
        control={
          <Switch
            checked={formData.notifyStateChange ?? true}
            onChange={(e) => onChange("notifyStateChange", e.target.checked)}
          />
        }
        label="Send player notification on state change"
      />

      <FormControlLabel
        control={
          <Switch
            checked={formData.webhookEnabled ?? false}
            onChange={(e) => onChange("webhookEnabled", e.target.checked)}
          />
        }
        label="Expose lifecycle events to webhook"
      />

      <FormControlLabel
        control={
          <Switch
            checked={formData.snapshotEnabled ?? false}
            onChange={(e) => onChange("snapshotEnabled", e.target.checked)}
          />
        }
        label="Log wagering progress snapshots"
      />

      {formData.snapshotEnabled && (
        <TextField
          label="Snapshot Interval"
          size="small"
          value={formData.snapshotInterval || ""}
          onChange={(e) => onChange("snapshotInterval", e.target.value)}
          slotProps={{ input: { endAdornment: <span>hours</span> } }}
        />
      )}

      <TextField
        label="Reason Code Namespace"
        size="small"
        value={formData.reasonNamespace || ""}
        onChange={(e) => onChange("reasonNamespace", e.target.value)}
        placeholder="BONUS_LIFECYCLE"
      />

      <TextField
        label="Webhook Endpoint"
        size="small"
        value={formData.webhookUrl || ""}
        onChange={(e) => onChange("webhookUrl", e.target.value)}
        placeholder="https://your-backend.com/hooks/bonus"
      />

      <TextField
        label="Webhook Secret Key"
        type="password"
        size="small"
        value={formData.webhookSecret || ""}
        onChange={(e) => onChange("webhookSecret", e.target.value)}
        placeholder="sk_live_..."
      />

      {/* SECTION 4 */}
      <Section title="Manual Override Controls" />

      <TextField
        select
        label="Minimum Role to VOID"
        size="small"
        value={formData.roleVoid || ""}
        onChange={(e) => onChange("roleVoid", e.target.value)}
      >
        {ROLES.map((r) => (
          <MenuItem key={r} value={r}>
            {r}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        select
        label="Minimum Role to FORFEIT"
        size="small"
        value={formData.roleForfeit || ""}
        onChange={(e) => onChange("roleForfeit", e.target.value)}
      >
        {ROLES.map((r) => (
          <MenuItem key={r} value={r}>
            {r}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        select
        label="Minimum Role to Extend Expiry"
        size="small"
        value={formData.roleExtend || ""}
        onChange={(e) => onChange("roleExtend", e.target.value)}
      >
        {ROLES.map((r) => (
          <MenuItem key={r} value={r}>
            {r}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        select
        label="Minimum Role to Reinstate Voided Bonus"
        size="small"
        value={formData.roleReinstate || ""}
        onChange={(e) => onChange("roleReinstate", e.target.value)}
      >
        {ROLES.slice(1).map((r) => (
          <MenuItem key={r} value={r}>
            {r}
          </MenuItem>
        ))}
      </TextField>

      <FormControlLabel
        control={
          <Switch
            checked={formData.requireReason ?? true}
            onChange={(e) => onChange("requireReason", e.target.checked)}
          />
        }
        label="Require Override Reason"
      />

      <FormControlLabel
        control={
          <Switch
            checked={formData.dualApproval ?? false}
            onChange={(e) => onChange("dualApproval", e.target.checked)}
          />
        }
        label="Require Dual Approval for VOID"
      />

      <TextField
        label="Max Expiry Extension"
        size="small"
        value={formData.maxExtension || ""}
        onChange={(e) => onChange("maxExtension", e.target.value)}
        slotProps={{ input: { endAdornment: <span>days</span> } }}
      />

      {/* SECTION 5 */}
      <Section title="Player Notification Configuration" />

      {[
        ["notifyAwarded", "Notify on AWARDED", true],
        ["notifyActive", "Notify on ACTIVE", false],
        ["notifyProgress", "Notify on wagering progress", false],
        ["notifyCompleted", "Notify on COMPLETED", true],
        ["notifyExpired", "Notify on EXPIRED", true],
        ["notifyForfeited", "Notify on FORFEITED", true],
        ["notifyVoided", "Notify on VOIDED", false],
      ].map(([key, label, def]) => (
        <FormControlLabel
          key={key as string}
          control={
            <Switch
              checked={formData[key as keyof BonusFormData] as boolean ?? def}
              onChange={(e) => onChange(key as keyof BonusFormData, e.target.checked)}
            />
          }
          label={label as string}
        />
      ))}

      <Box sx={{ gridColumn: "1 / -1" }}>
        <Typography sx={{ mb: 1 }}>Notification Channel</Typography>
        <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1 }}>
          {CHANNELS.map((c) => (
            <Chip
              key={c}
              label={c}
              clickable
              color={
                (formData.channels || []).includes(c) ? "primary" : "default"
              }
              onClick={() => toggleChip(c)}
            />
          ))}
        </Stack>
      </Box>

      <TextField
        label="Notification Sender ID"
        size="small"
        value={formData.senderId || ""}
        onChange={(e) => onChange("senderId", e.target.value)}
        placeholder="bonuses@operator.com"
      />
    </Box>
  );
};

export default BonusLifecycleConfig;
