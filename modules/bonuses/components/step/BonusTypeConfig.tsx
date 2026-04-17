import {
  Box,
  TextField,
  MenuItem,
  Chip,
  Stack,
  Switch,
  FormControlLabel,
} from "@mui/material";
import React from "react";
import { BonusFormData } from "../../hooks/useWizardForm";

type BonusType =
  | "WELCOME"
  | "DEPOSIT"
  | "FREE_SPINS"
  | "CASHBACK"
  | "REFERRAL"
  | "RELOAD"
  | "VIP";

const BONUS_TYPES = [
  { label: "Welcome Bonus", value: "WELCOME" },
  { label: "Deposit Bonus", value: "DEPOSIT" },
  { label: "Free Spins", value: "FREE_SPINS" },
  { label: "Cashback", value: "CASHBACK" },
  { label: "Referral Bonus", value: "REFERRAL" },
  { label: "Reload Bonus", value: "RELOAD" },
  { label: "VIP Milestone Bonus", value: "VIP" },
];

const GAME_OPTIONS = [
  "Slots",
  "Live Casino",
  "Table Games",
  "Scratch Cards",
  "Sports Betting",
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const BonusTypeConfig = ({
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

  const renderWelcome = () => (
    <>
      <TextField
        fullWidth
        label="Match Percentage"
        size="small"
        value={formData.matchPercentage || ""}
        onChange={(e) => onChange("matchPercentage", e.target.value)}
      />
      <TextField
        fullWidth
        label="Maximum Bonus Cap (£)"
        size="small"
        value={formData.maxCap || ""}
        onChange={(e) => onChange("maxCap", e.target.value)}
      />
      <TextField
        fullWidth
        label="Minimum First Deposit (£)"
        size="small"
        value={formData.minDeposit || ""}
        onChange={(e) => onChange("minDeposit", e.target.value)}
      />
      <TextField
        fullWidth
        label="Wagering Multiplier"
        size="small"
        value={formData.wagering || ""}
        onChange={(e) => onChange("wagering", e.target.value)}
      />
      <TextField
        fullWidth
        label="Expiry Period (days)"
        size="small"
        value={formData.expiry || ""}
        onChange={(e) => onChange("expiry", e.target.value)}
      />

      <TextField
        select
        fullWidth
        label="Trigger"
        size="small"
        value={formData.trigger || ""}
        onChange={(e) => onChange("trigger", e.target.value)}
      >
        <MenuItem value="first_deposit">First deposit only</MenuItem>
        <MenuItem value="yearly">First deposit per calendar year</MenuItem>
      </TextField>

      <Box>
        <label>Eligible Games</label>
        <Stack direction="row" sx={{ gap: 1, mt: 1, flexWrap: "wrap" }}>
          {GAME_OPTIONS.map((g) => (
            <Chip
              key={g}
              label={g}
              clickable
              color={
                (formData.eligibleGames || []).includes(g)
                  ? "primary"
                  : "default"
              }
              onClick={() => toggleChip("eligibleGames", g)}
            />
          ))}
        </Stack>
      </Box>
    </>
  );

  const renderDeposit = () => (
    <>
      <TextField
        fullWidth
        label="Trigger Deposit Number"
        size="small"
        value={formData.depositNumber || ""}
        onChange={(e) => onChange("depositNumber", e.target.value)}
      />
      <TextField
        fullWidth
        label="Match Percentage"
        size="small"
        value={formData.matchPercentage || ""}
        onChange={(e) => onChange("matchPercentage", e.target.value)}
      />
      <TextField
        fullWidth
        label="Minimum Deposit (£)"
        size="small"
        value={formData.minDeposit || ""}
        onChange={(e) => onChange("minDeposit", e.target.value)}
      />
      <TextField
        fullWidth
        label="Maximum Bonus Cap (£)"
        size="small"
        value={formData.maxCap || ""}
        onChange={(e) => onChange("maxCap", e.target.value)}
      />
      <TextField
        fullWidth
        label="Per Player Limit"
        size="small"
        value={formData.limit || ""}
        onChange={(e) => onChange("limit", e.target.value)}
      />
      <TextField
        select
        fullWidth
        label="Calendar Period"
        size="small"
        value={formData.period || ""}
        onChange={(e) => onChange("period", e.target.value)}
      >
        <MenuItem value="month">Calendar month</MenuItem>
        <MenuItem value="week">Calendar week</MenuItem>
        <MenuItem value="rolling">Rolling 30 days</MenuItem>
      </TextField>
      <TextField
        fullWidth
        label="Wagering Multiplier"
        size="small"
        value={formData.wagering || ""}
        onChange={(e) => onChange("wagering", e.target.value)}
      />
    </>
  );

  const renderFreeSpins = () => (
    <>
      <TextField
        fullWidth
        label="Number of Spins"
        size="small"
        value={formData.spins || ""}
        onChange={(e) => onChange("spins", e.target.value)}
      />
      <TextField
        fullWidth
        label="Denomination per Spin (£)"
        size="small"
        value={formData.denomination || ""}
        onChange={(e) => onChange("denomination", e.target.value)}
      />
      <TextField
        fullWidth
        label="Win Cap per Spin (£)"
        size="small"
        value={formData.winCap || ""}
        onChange={(e) => onChange("winCap", e.target.value)}
      />
      <TextField
        fullWidth
        label="Total Win Cap (£)"
        size="small"
        value={formData.totalCap || ""}
        onChange={(e) => onChange("totalCap", e.target.value)}
      />
      <TextField
        fullWidth
        multiline
        rows={3}
        label="Eligible Games (IDs)"
        value={formData.games || ""}
        onChange={(e) => onChange("games", e.target.value)}
      />
      <TextField
        select
        fullWidth
        label="Wagering on Winnings"
        size="small"
        value={formData.wageringApplies || ""}
        onChange={(e) => onChange("wageringApplies", e.target.value)}
      >
        <MenuItem value="yes">Applies</MenuItem>
        <MenuItem value="no">Does not apply</MenuItem>
      </TextField>

      {formData.wageringApplies === "yes" && (
        <TextField
          fullWidth
          label="Wagering Multiplier"
          size="small"
          value={formData.wageringMultiplier || ""}
          onChange={(e) => onChange("wageringMultiplier", e.target.value)}
        />
      )}
    </>
  );

  const renderCashback = () => (
    <>
      <TextField
        fullWidth
        label="Cashback Percentage"
        size="small"
        value={formData.percentage || ""}
        onChange={(e) => onChange("percentage", e.target.value)}
      />
      <TextField
        fullWidth
        label="Maximum Cashback (£)"
        size="small"
        value={formData.maxCashback || ""}
        onChange={(e) => onChange("maxCashback", e.target.value)}
      />
      <TextField
        select
        fullWidth
        label="Calculation Period"
        size="small"
        value={formData.period || ""}
        onChange={(e) => onChange("period", e.target.value)}
      >
        <MenuItem value="daily">Daily</MenuItem>
        <MenuItem value="weekly">Weekly</MenuItem>
        <MenuItem value="monthly">Monthly</MenuItem>
      </TextField>

      <FormControlLabel
        control={
          <Switch
            checked={formData.excludeBonus || false}
            onChange={(e) => onChange("excludeBonus", e.target.checked)}
          />
        }
        label="Exclude bonused funds"
      />

      <FormControlLabel
        control={
          <Switch
            checked={formData.notify || false}
            onChange={(e) => onChange("notify", e.target.checked)}
          />
        }
        label="Notify player before payout"
      />
    </>
  );

  const renderReload = () => (
    <>
      <TextField
        fullWidth
        label="Match Percentage"
        size="small"
        value={formData.match || ""}
        onChange={(e) => onChange("match", e.target.value)}
      />
      <TextField
        fullWidth
        label="Max Bonus Cap (£)"
        size="small"
        value={formData.cap || ""}
        onChange={(e) => onChange("cap", e.target.value)}
      />

      <Box>
        <label>Eligible Days</label>
        <Stack direction="row" sx={{ gap: 1, mt: 1 }}>
          {DAYS.map((d) => (
            <Chip
              key={d}
              label={d}
              clickable
              color={(formData.days || []).includes(d) ? "primary" : "default"}
              onClick={() => toggleChip("days", d)}
            />
          ))}
        </Stack>
      </Box>
    </>
  );

  const renderDynamic = () => {
    switch (formData.bonusType) {
      case "WELCOME":
        return renderWelcome();
      case "DEPOSIT":
        return renderDeposit();
      case "FREE_SPINS":
        return renderFreeSpins();
      case "CASHBACK":
        return renderCashback();
      case "RELOAD":
        return renderReload();
      default:
        return null;
    }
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
      {/* GLOBAL FIELDS */}
      <TextField
        select
        fullWidth
        label="Bonus Type"
        size="small"
        value={formData.bonusType || ""}
        onChange={(e) => onChange("bonusType", e.target.value)}
      >
        {BONUS_TYPES.map((b) => (
          <MenuItem key={b.value} value={b.value}>
            {b.label}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        fullWidth
        label="Internal Reference ID"
        size="small"
        value={formData.internalId || ""}
        onChange={(e) => onChange("internalId", e.target.value)}
      />

      <Box sx={{ gridColumn: "1 / -1" }}>
        <TextField
          fullWidth
          label="Display Name"
          size="small"
          value={formData.displayName || ""}
          onChange={(e) => onChange("displayName", e.target.value)}
        />
      </Box>

      {/* DYNAMIC SECTION */}
      <Box
        sx={{
          gridColumn: "1 / -1",
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "1fr 1fr",
          },
          gap: 3,
        }}
      >
        {renderDynamic()}
      </Box>
    </Box>
  );
};

export default BonusTypeConfig;
