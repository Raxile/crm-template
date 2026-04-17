import {
  Box,
  TextField,
  MenuItem,
  Typography,
  Divider,
  Switch,
  FormControlLabel,
  LinearProgress,
} from "@mui/material";
import React from "react";
import { BonusFormData } from "../../hooks/useWizardForm";

const GAME_ROWS = [
  { key: "slots", label: "Slots", default: 100 },
  { key: "live", label: "Live Casino", default: 20 },
  { key: "table", label: "Table Games", default: 10 },
  { key: "scratch", label: "Scratch Cards", default: 50 },
  { key: "sports", label: "Sports Betting", default: 0 },
];

const Section = ({ title }: { title: string }) => (
  <Box sx={{ gridColumn: "1 / -1", mt: 2 }}>
    <Typography sx={{ fontWeight: 600, mb: 1 }}>{title}</Typography>
    <Divider />
  </Box>
);

const WageringRulesConfig = ({
  formData,
  onChange,
}: {
  formData: BonusFormData;
  onChange: (key: keyof BonusFormData, value: BonusFormData[keyof BonusFormData]) => void;
}) => {
  const getContribution = (key: string, def: number) =>
    formData.contributions?.[key] ?? def;

  const updateContribution = (key: string, value: number) => {
    onChange("contributions", {
      ...formData.contributions,
      [key]: value,
    });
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
      <Section title="Wagering Multiplier" />

      <TextField
        fullWidth
        label="Multiplier"
        size="small"
        value={formData.multiplier || ""}
        onChange={(e) => onChange("multiplier", Number(e.target.value))}
        slotProps={{ input: { endAdornment: <span>x</span> } }}
        helperText={
          formData.multiplier
            ? `Player must wager ${formData.multiplier}× the bonus amount before withdrawal.`
            : ""
        }
      />

      <TextField
        select
        fullWidth
        label="Applies To"
        size="small"
        value={formData.appliesTo || ""}
        onChange={(e) => onChange("appliesTo", e.target.value)}
      >
        <MenuItem value="bonus">Bonus amount only</MenuItem>
        <MenuItem value="bonus_deposit">Bonus + deposit amount</MenuItem>
        <MenuItem value="winnings">Winnings only</MenuItem>
      </TextField>

      <TextField
        fullWidth
        label="Maximum Bet While Active"
        size="small"
        value={formData.maxBet || ""}
        onChange={(e) => onChange("maxBet", e.target.value)}
        slotProps={{ input: { endAdornment: <span>£</span> } }}
        helperText="Enforced at bet placement. Bets exceeding limit forfeit bonus."
      />

      {/* SECTION 2 */}
      <Section title="Game Contribution Weights" />

      <Box sx={{ gridColumn: "1 / -1" }}>
        {GAME_ROWS.map((row) => {
          const value = getContribution(row.key, row.default);

          return (
            <Box
              key={row.key}
              sx={{
                display: "grid",
                gridTemplateColumns: "200px 1fr 120px",
                gap: 2,
                alignItems: "center",
                mb: 2,
              }}
            >
              <Typography>{row.label}</Typography>

              <LinearProgress
                variant="determinate"
                value={value || 0}
                sx={{ height: 8, borderRadius: 5 }}
              />

              <TextField
                size="small"
                value={value}
                onChange={(e) =>
                  updateContribution(row.key, Number(e.target.value))
                }
                slotProps={{ input: { endAdornment: <span>%</span> } }}
              />
            </Box>
          );
        })}

        <Typography variant="caption" color="text.secondary">
          Games with RTP &gt; 97% are automatically capped to the Scratch Cards
          weight. Override via the High-RTP field below.
        </Typography>
      </Box>

      <TextField
        fullWidth
        label="High-RTP Contribution Override"
        size="small"
        value={formData.highRtp || ""}
        onChange={(e) => onChange("highRtp", e.target.value)}
        slotProps={{ input: { endAdornment: <span>%</span> } }}
        helperText="Applied to games with RTP > 97%"
      />

      <TextField
        fullWidth
        label="RTP Threshold"
        size="small"
        value={formData.rtpThreshold || ""}
        onChange={(e) => onChange("rtpThreshold", e.target.value)}
        slotProps={{ input: { endAdornment: <span>%</span> } }}
      />

      <TextField
        fullWidth
        label="Min Wager Per Session"
        size="small"
        value={formData.minWager || ""}
        onChange={(e) => onChange("minWager", e.target.value)}
        slotProps={{ input: { endAdornment: <span>£</span> } }}
      />

      {/* SECTION 3 */}
      <Section title="Wallet Deduction Logic" />

      <TextField
        select
        fullWidth
        label="Deduction Order"
        size="small"
        value={formData.deductionOrder || ""}
        onChange={(e) => onChange("deductionOrder", e.target.value)}
      >
        <MenuItem value="bonus_first">Bonus first, then real money</MenuItem>
        <MenuItem value="real_first">Real money first, then bonus</MenuItem>
      </TextField>

      <TextField
        select
        fullWidth
        label="Forfeiture Rule"
        size="small"
        value={formData.forfeitureRule || ""}
        onChange={(e) => onChange("forfeitureRule", e.target.value)}
      >
        <MenuItem value="bonus_only">
          Forfeit bonus on early withdrawal
        </MenuItem>
        <MenuItem value="bonus_winnings">
          Forfeit bonus + winnings on early withdrawal
        </MenuItem>
        <MenuItem value="partial">Allow partial withdrawal</MenuItem>
      </TextField>

      {/* SECTION 4 */}
      <Section title="Advanced Wagering Controls" />

      <FormControlLabel
        control={
          <Switch
            checked={formData.bonusFirst || false}
            onChange={(e) => onChange("bonusFirst", e.target.checked)}
          />
        }
        label="Activate bonus wallet before real-money wallet"
      />

      <FormControlLabel
        control={
          <Switch
            checked={formData.capWinnings || false}
            onChange={(e) => onChange("capWinnings", e.target.checked)}
          />
        }
        label="Apply maximum winnings cap on bonus-funded bets"
      />

      {formData.capWinnings && (
        <TextField
          fullWidth
          label="Maximum Winnings Cap"
          size="small"
          value={formData.maxWinningsCap || ""}
          onChange={(e) => onChange("maxWinningsCap", e.target.value)}
          slotProps={{ input: { endAdornment: <span>£</span> } }}
          helperText="Absolute ceiling on withdrawable winnings generated while bonus is active"
        />
      )}

      <FormControlLabel
        control={
          <Switch
            checked={formData.restrictGames || false}
            onChange={(e) => onChange("restrictGames", e.target.checked)}
          />
        }
        label="Lock game access to eligible categories only"
      />

      <FormControlLabel
        control={
          <Switch
            checked={formData.voidOnExcluded || false}
            onChange={(e) => onChange("voidOnExcluded", e.target.checked)}
          />
        }
        label="Void bonus on excluded game play"
      />
    </Box>
  );
};

export default WageringRulesConfig;
