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

const Section = ({
  title,
  risk,
}: {
  title: string;
  risk: "HIGH" | "MEDIUM";
}) => {
  const color = risk === "HIGH" ? "#d32f2f" : "#ed6c02";

  return (
    <Box sx={{ gridColumn: "1 / -1", mt: 3 }}>
      <Stack direction="row" sx={{ alignItems: "center", gap: 1 }}>
        <Typography sx={{ fontWeight: 600 }}>{title}</Typography>
        <Box
          sx={{
            px: 1,
            py: 0.3,
            borderRadius: 5,
            fontSize: 11,
            background: color,
            color: "#fff",
          }}
        >
          {risk} RISK
        </Box>
      </Stack>
      <Divider sx={{ mt: 1 }} />
    </Box>
  );
};

const InfoBar = ({ text }: { text: string }) => (
  <Box
    sx={{
      gridColumn: "1 / -1",
      p: 1.5,
      borderRadius: 1,
      background: "#f5f5f5",
      fontSize: 13,
    }}
  >
    {text}
  </Box>
);

const CHIP_OPTIONS = [
  "IP Address",
  "Device Fingerprint",
  "Email Domain",
  "Phone Number",
  "Payment Method",
  "Browser Fingerprint",
];

const BONUS_TYPES = [
  "Welcome Bonus",
  "Deposit Bonus",
  "Free Spins",
  "Cashback",
  "Referral Bonus",
  "Reload Bonus",
  "VIP Milestone",
];

const CHANNEL_ACTIONS = [
  "Block claim",
  "Flag for review",
  "Block + notify compliance",
];

const AbusePreventionConfig = ({
  formData,
  onChange,
}: {
  formData: BonusFormData;
  onChange: (key: keyof BonusFormData, value: BonusFormData[keyof BonusFormData]) => void;
}) => {
  const toggleChip = (field: keyof BonusFormData, value: string) => {
    const current = (formData[field] as string[]) || [];
    const exists = current.includes(value);
    const updated = exists
      ? current.filter((v: string) => v !== value)
      : [...current, value];
    onChange(field, updated);
  };

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
        gap: 3,
      }}
    >
      {/* SECTION 1 */}
      <Section title="Multi-Account Bonus Farming" risk="HIGH" />

      <InfoBar text="Detects players operating multiple accounts to claim bonuses repeatedly. Uses device fingerprinting and IP clustering as primary signals." />

      <TextField
        select
        label="Detection Engine"
        size="small"
        value={formData.engine || ""}
        onChange={(e) => onChange("engine", e.target.value)}
      >
        <MenuItem value="fp">FingerprintJS Pro</MenuItem>
        <MenuItem value="internal">Internal Heuristics</MenuItem>
        <MenuItem value="both">Both</MenuItem>
      </TextField>

      <TextField
        type="password"
        label="FingerprintJS Pro API Key"
        size="small"
        value={formData.apiKey || ""}
        onChange={(e) => onChange("apiKey", e.target.value)}
        placeholder="fp_live_..."
      />

      <TextField
        label="Shared Identifier Threshold"
        size="small"
        value={formData.threshold || ""}
        onChange={(e) => onChange("threshold", e.target.value)}
        slotProps={{ input: { endAdornment: <span>identifiers</span> } }}
      />

      <Box sx={{ gridColumn: "1 / -1" }}>
        <Typography sx={{ mb: 1 }}>Identifiers to Track</Typography>
        <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1 }}>
          {CHIP_OPTIONS.map((c) => (
            <Chip
              key={c}
              label={c}
              clickable
              color={
                (formData.identifiers || []).includes(c) ? "primary" : "default"
              }
              onClick={() => toggleChip("identifiers", c)}
            />
          ))}
        </Stack>
      </Box>

      <TextField
        label="Confidence Score Threshold"
        size="small"
        value={formData.confidence || ""}
        onChange={(e) => onChange("confidence", e.target.value)}
        slotProps={{ input: { endAdornment: <span>%</span> } }}
      />

      <TextField
        label="IP Clustering Window"
        size="small"
        value={formData.ipWindow || ""}
        onChange={(e) => onChange("ipWindow", e.target.value)}
        slotProps={{ input: { endAdornment: <span>hours</span> } }}
      />

      <TextField
        select
        label="Action on Detection"
        size="small"
        value={formData.action || ""}
        onChange={(e) => onChange("action", e.target.value)}
      >
        <MenuItem value="flag">Flag account</MenuItem>
        <MenuItem value="suspend_bonus">Auto-suspend bonus</MenuItem>
        <MenuItem value="notify">Suspend + notify compliance</MenuItem>
        <MenuItem value="block">Void + block account</MenuItem>
      </TextField>

      <TextField
        label="Alert Recipient"
        size="small"
        value={formData.alertEmail || ""}
        onChange={(e) => onChange("alertEmail", e.target.value)}
        placeholder="compliance@operator.com"
      />

      <FormControlLabel
        control={
          <Switch
            checked={formData.shareSignals ?? true}
            onChange={(e) => onChange("shareSignals", e.target.checked)}
          />
        }
        label="Share detection signals across bonus types"
      />

      <FormControlLabel
        control={
          <Switch
            checked={formData.logComparisons ?? true}
            onChange={(e) => onChange("logComparisons", e.target.checked)}
          />
        }
        label="Log all identifier comparisons"
      />

      {/* SECTION 2 */}
      <Section title="Withdrawal Before Wagering" risk="MEDIUM" />

      <InfoBar text="Enforces the wagering gate at the withdrawal API layer. Players attempting withdrawal before completing wagering requirements are blocked." />

      <TextField
        select
        label="Gateway Enforcement Mode"
        size="small"
        value={formData.gateway || ""}
        onChange={(e) => onChange("gateway", e.target.value)}
      >
        <MenuItem value="block">Block at API</MenuItem>
        <MenuItem value="warn">Warn player</MenuItem>
        <MenuItem value="forfeit">Auto-forfeit</MenuItem>
        <MenuItem value="notify">Block + notify</MenuItem>
      </TextField>

      <TextField
        label="HTTP Error Code"
        size="small"
        value={formData.httpCode || ""}
        onChange={(e) => onChange("httpCode", e.target.value)}
      />

      <TextField
        label="Error Response Message"
        size="small"
        value={formData.errorMsg || ""}
        onChange={(e) => onChange("errorMsg", e.target.value)}
      />

      <FormControlLabel
        control={
          <Switch
            checked={formData.includeRemaining ?? true}
            onChange={(e) => onChange("includeRemaining", e.target.checked)}
          />
        }
        label="Include remaining wager amount"
      />

      <FormControlLabel
        control={
          <Switch
            checked={formData.notifyPlayer ?? true}
            onChange={(e) => onChange("notifyPlayer", e.target.checked)}
          />
        }
        label="Notify player via email"
      />

      <FormControlLabel
        control={
          <Switch
            checked={formData.notifyCompliance ?? false}
            onChange={(e) => onChange("notifyCompliance", e.target.checked)}
          />
        }
        label="Notify compliance on repeated attempts"
      />

      {formData.notifyCompliance && (
        <>
          <TextField
            label="Repeated Attempt Threshold"
            size="small"
            value={formData.repeatThreshold || ""}
            onChange={(e) => onChange("repeatThreshold", e.target.value)}
            slotProps={{ input: { endAdornment: <span>attempts</span> } }}
          />
          <TextField
            label="Detection Window"
            size="small"
            value={formData.repeatWindow || ""}
            onChange={(e) => onChange("repeatWindow", e.target.value)}
            slotProps={{ input: { endAdornment: <span>hours</span> } }}
          />
        </>
      )}

      {/* SECTION 3 */}
      <Section title="Low-Margin Game Exploitation" risk="MEDIUM" />

      <InfoBar text="Players may attempt to exploit high-RTP games to meet wagering requirements with minimal expected loss." />

      <FormControlLabel
        control={
          <Switch
            checked={formData.rtpCap ?? true}
            onChange={(e) => onChange("rtpCap", e.target.checked)}
          />
        }
        label="RTP Cap Enforcement"
      />

      <TextField
        label="RTP Threshold"
        size="small"
        value={formData.rtpThreshold || ""}
        onChange={(e) => onChange("rtpThreshold", e.target.value)}
        slotProps={{ input: { endAdornment: <span>%</span> } }}
      />

      <TextField
        label="Overridden Contribution Weight"
        size="small"
        value={formData.overrideWeight || ""}
        onChange={(e) => onChange("overrideWeight", e.target.value)}
        slotProps={{ input: { endAdornment: <span>%</span> } }}
      />

      <TextField
        multiline
        rows={3}
        label="Excluded Game IDs"
        value={formData.excludedGames || ""}
        onChange={(e) => onChange("excludedGames", e.target.value)}
      />

      <TextField
        select
        label="Action on Excluded Game Play"
        size="small"
        value={formData.excludedAction || ""}
        onChange={(e) => onChange("excludedAction", e.target.value)}
      >
        <MenuItem value="silent">Reduce to 0%</MenuItem>
        <MenuItem value="warn">Warn player</MenuItem>
        <MenuItem value="void">Void bonus</MenuItem>
      </TextField>

      {/* SECTION 4 */}
      <Section title="Velocity Abuse" risk="MEDIUM" />

      <InfoBar text="Limits frequency of bonus claims within a rolling window." />

      <TextField
        label="Max Bonus Claims"
        size="small"
        value={formData.maxClaims || ""}
        onChange={(e) => onChange("maxClaims", e.target.value)}
      />

      <TextField
        label="Rolling Window"
        size="small"
        value={formData.window || ""}
        onChange={(e) => onChange("window", e.target.value)}
        slotProps={{ input: { endAdornment: <span>days</span> } }}
      />

      <Box sx={{ gridColumn: "1 / -1" }}>
        <Typography sx={{ mb: 1 }}>Per Bonus Type Override</Typography>
        {BONUS_TYPES.map((b) => (
          <Box
            key={b}
            sx={{
              display: "grid",
              gridTemplateColumns: "200px 1fr 1fr 1fr",
              gap: 2,
              mb: 1,
            }}
          >
            <Typography>{b}</Typography>
            <TextField size="small" placeholder="Max Claims" />
            <TextField size="small" placeholder="Window (days)" />
            <TextField select size="small">
              {CHANNEL_ACTIONS.map((a) => (
                <MenuItem key={a}>{a}</MenuItem>
              ))}
            </TextField>
          </Box>
        ))}
      </Box>

      <TextField
        select
        label="Global Action"
        size="small"
        value={formData.globalAction || ""}
        onChange={(e) => onChange("globalAction", e.target.value)}
      >
        <MenuItem value="block_notify">Block + notify</MenuItem>
        <MenuItem value="flag">Flag</MenuItem>
        <MenuItem value="forfeit">Auto-forfeit</MenuItem>
        <MenuItem value="silent">Silent block</MenuItem>
      </TextField>

      {/* SECTION 5 */}
      <Section title="Coordinated Ring Abuse" risk="HIGH" />

      <InfoBar text="Detects networks of coordinated accounts exploiting referral chains." />

      <TextField
        select
        label="Graph Analysis Engine"
        size="small"
        value={formData.graphEngine || ""}
        onChange={(e) => onChange("graphEngine", e.target.value)}
      >
        <MenuItem value="internal">Internal Graph DB</MenuItem>
        <MenuItem value="neo4j">Neo4j</MenuItem>
        <MenuItem value="neptune">AWS Neptune</MenuItem>
        <MenuItem value="cosmos">Azure Cosmos DB</MenuItem>
      </TextField>

      <TextField
        type="password"
        label="Graph DB Connection String"
        size="small"
        value={formData.connection || ""}
        onChange={(e) => onChange("connection", e.target.value)}
      />

      <TextField
        label="Minimum Ring Size"
        size="small"
        value={formData.ringSize || ""}
        onChange={(e) => onChange("ringSize", e.target.value)}
        slotProps={{ input: { endAdornment: <span>nodes</span> } }}
      />

      <TextField
        label="Topology Score Threshold"
        size="small"
        value={formData.score || ""}
        onChange={(e) => onChange("score", e.target.value)}
      />

      <TextField
        select
        label="Analysis Trigger"
        size="small"
        value={formData.trigger || ""}
        onChange={(e) => onChange("trigger", e.target.value)}
      >
        <MenuItem value="referral">On referral claim</MenuItem>
        <MenuItem value="all">All bonus claims</MenuItem>
        <MenuItem value="batch">Scheduled batch</MenuItem>
        <MenuItem value="manual">Manual</MenuItem>
      </TextField>

      {formData.trigger === "batch" && (
        <TextField
          label="Batch Interval"
          size="small"
          value={formData.batchInterval || ""}
          onChange={(e) => onChange("batchInterval", e.target.value)}
          slotProps={{ input: { endAdornment: <span>hours</span> } }}
        />
      )}
    </Box>
  );
};

export default AbusePreventionConfig;
