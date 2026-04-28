'use client';

import { useState } from 'react';
import {
  Box,
  TextField,
  MenuItem,
  Switch,
  FormControlLabel,
  FormControl,
  RadioGroup,
  Radio,
  Chip,
  Stack,
  Typography,
  Alert,
  IconButton,
  Button,
  Paper,
  Divider,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveCircleOutlined from '@mui/icons-material/RemoveCircleOutlined';
import {
  STEP_3_RULE_BASED_FIELDS,
  STEP_3_DYNAMIC_FIELDS,
  STEP_3_AI_FIELDS,
  AI_MODEL_META,
  type WizardField,
  type ConditionGroup,
  type ConditionRule,
  type ConditionDimension,
  type LogicOperator,
} from '../../constant/step3Fields';
import { type SegmentFormData } from '../../hooks/useWizardForm';

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

function genId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

function emptyRule(logic: LogicOperator = 'AND'): ConditionRule {
  return { id: genId(), dimension: '', operator: '', value: '', logic };
}

function emptyGroup(logic: LogicOperator = 'AND'): ConditionGroup {
  return { id: genId(), logic, rules: [emptyRule()] };
}

// ─────────────────────────────────────────────────────────────────────────────
// RuleValueInput
// ─────────────────────────────────────────────────────────────────────────────

interface RuleValueInputProps {
  dim: ConditionDimension | undefined;
  operator: string;
  value: ConditionRule['value'];
  onChange: (v: ConditionRule['value']) => void;
}

function RuleValueInput({ dim, operator, value, onChange }: RuleValueInputProps) {
  if (!dim) return null;

  const strVal = typeof value === 'string' ? value : '';
  const numVal = typeof value === 'number' ? String(value) : '';
  const arrVal = Array.isArray(value) ? (value as string[]) : [];

  // "within last N days"
  if (operator === 'within last') {
    return (
      <TextField
        size="small"
        type="number"
        placeholder="Days"
        value={numVal}
        label="Days"
        sx={{ width: 110 }}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    );
  }

  if (dim.valueType === 'between') {
    const lo = arrVal[0] ?? '';
    const hi = arrVal[1] ?? '';
    return (
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <TextField
          size="small"
          type="number"
          label="Min"
          value={lo}
          sx={{ width: 110 }}
          onChange={(e) => onChange([e.target.value, hi])}
        />
        <Typography variant="caption" color="text.secondary">
          –
        </Typography>
        <TextField
          size="small"
          type="number"
          label="Max"
          value={hi}
          sx={{ width: 110 }}
          onChange={(e) => onChange([lo, e.target.value])}
        />
      </Stack>
    );
  }

  if (dim.valueType === 'date') {
    if (operator === 'between') {
      const lo = arrVal[0] ?? '';
      const hi = arrVal[1] ?? '';
      return (
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
          <TextField
            size="small"
            type="date"
            label="From"
            value={lo}
            slotProps={{ inputLabel: { shrink: true } }}
            sx={{ width: 160 }}
            onChange={(e) => onChange([e.target.value, hi])}
          />
          <Typography variant="caption" color="text.secondary">
            –
          </Typography>
          <TextField
            size="small"
            type="date"
            label="To"
            value={hi}
            slotProps={{ inputLabel: { shrink: true } }}
            sx={{ width: 160 }}
            onChange={(e) => onChange([lo, e.target.value])}
          />
        </Stack>
      );
    }
    return (
      <TextField
        size="small"
        type="date"
        label="Date"
        value={strVal}
        slotProps={{ inputLabel: { shrink: true } }}
        sx={{ width: 180 }}
        onChange={(e) => onChange(e.target.value)}
      />
    );
  }

  if (dim.valueType === 'number') {
    return (
      <TextField
        size="small"
        type="number"
        label="Value"
        value={numVal}
        sx={{ width: 140 }}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    );
  }

  if (dim.valueType === 'select' && dim.options) {
    return (
      <TextField
        select
        size="small"
        label="Value"
        value={strVal}
        sx={{ minWidth: 160 }}
        onChange={(e) => onChange(e.target.value)}
      >
        {dim.options.map((o) => (
          <MenuItem key={o.value} value={o.value}>
            {o.label}
          </MenuItem>
        ))}
      </TextField>
    );
  }

  if (dim.valueType === 'multiselect' && dim.options) {
    const selected = arrVal;
    const toggle = (v: string) =>
      onChange(selected.includes(v) ? selected.filter((x) => x !== v) : [...selected, v]);
    return (
      <Stack direction="row" spacing={0.5} sx={{ flexWrap: 'wrap', gap: 0.5 }}>
        {dim.options.map((o) => (
          <Chip
            key={o.value}
            label={o.label}
            size="small"
            clickable
            color={selected.includes(o.value) ? 'primary' : 'default'}
            variant={selected.includes(o.value) ? 'filled' : 'outlined'}
            onClick={() => toggle(o.value)}
          />
        ))}
      </Stack>
    );
  }

  return (
    <TextField
      size="small"
      label="Value"
      placeholder="Value"
      value={strVal}
      sx={{ width: 180 }}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// RuleRow
// ─────────────────────────────────────────────────────────────────────────────

interface RuleRowProps {
  rule: ConditionRule;
  dimensions: ConditionDimension[];
  isFirst: boolean;
  groupLogic: LogicOperator;
  onUpdate: (updated: ConditionRule) => void;
  onRemove: () => void;
}

function RuleRow({ rule, dimensions, isFirst, groupLogic, onUpdate, onRemove }: RuleRowProps) {
  const dim = dimensions.find((d) => d.value === rule.dimension);

  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, flexWrap: 'wrap' }}>
      <Box sx={{ width: 48, pt: 1, flexShrink: 0 }}>
        {!isFirst && (
          <Chip
            label={groupLogic}
            size="small"
            color="secondary"
            variant="outlined"
            sx={{ fontSize: 11, height: 24 }}
          />
        )}
      </Box>

      <TextField
        select
        size="small"
        label="Dimension"
        value={rule.dimension}
        sx={{ minWidth: 200 }}
        onChange={(e) => onUpdate({ ...rule, dimension: e.target.value, operator: '', value: '' })}
      >
        {dimensions.map((d) => (
          <MenuItem key={d.value} value={d.value}>
            {d.label}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        select
        size="small"
        label="Operator"
        value={rule.operator}
        sx={{ minWidth: 160 }}
        disabled={!dim}
        onChange={(e) => onUpdate({ ...rule, operator: e.target.value, value: '' })}
      >
        {(dim?.operators ?? []).map((op) => (
          <MenuItem key={op} value={op}>
            {op}
          </MenuItem>
        ))}
      </TextField>

      <Box sx={{ pt: 0.5 }}>
        <RuleValueInput
          dim={dim}
          operator={rule.operator}
          value={rule.value}
          onChange={(v) => onUpdate({ ...rule, value: v })}
        />
      </Box>

      <IconButton size="small" onClick={onRemove} color="error" sx={{ mt: 0.5 }}>
        <RemoveCircleOutlined fontSize="small" />
      </IconButton>
    </Box>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ConditionGroupBlock (recursive)
// ─────────────────────────────────────────────────────────────────────────────

interface ConditionGroupBlockProps {
  group: ConditionGroup;
  dimensions: ConditionDimension[];
  depth: number;
  maxDepth: number;
  isRoot?: boolean;
  onUpdate: (updated: ConditionGroup) => void;
  onRemove?: () => void;
}

function ConditionGroupBlock({
  group,
  dimensions,
  depth,
  maxDepth,
  isRoot = false,
  onUpdate,
  onRemove,
}: ConditionGroupBlockProps) {
  const patch = (g: ConditionGroup) => onUpdate(g);

  const setLogic = (l: LogicOperator) => patch({ ...group, logic: l });

  const addRule = () => patch({ ...group, rules: [...group.rules, emptyRule(group.logic)] });

  const removeRule = (id: string) => {
    if (group.rules.length <= 1) return;
    patch({ ...group, rules: group.rules.filter((r) => r.id !== id) });
  };

  const updateRule = (updated: ConditionRule) =>
    patch({ ...group, rules: group.rules.map((r) => (r.id === updated.id ? updated : r)) });

  const addNestedGroup = () => patch({ ...group, groups: [...(group.groups ?? []), emptyGroup()] });

  const removeNestedGroup = (id: string) =>
    patch({ ...group, groups: (group.groups ?? []).filter((g) => g.id !== id) });

  const updateNestedGroup = (updated: ConditionGroup) =>
    patch({
      ...group,
      groups: (group.groups ?? []).map((g) => (g.id === updated.id ? updated : g)),
    });

  return (
    <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
      {/* Header: logic toggle + remove */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
            {isRoot ? 'WHERE' : 'GROUP'}
          </Typography>
          {(['AND', 'OR'] as LogicOperator[]).map((l) => (
            <Chip
              key={l}
              label={l}
              size="small"
              clickable
              color={group.logic === l ? 'primary' : 'default'}
              variant={group.logic === l ? 'filled' : 'outlined'}
              onClick={() => setLogic(l)}
              sx={{ fontWeight: 600, fontSize: 11 }}
            />
          ))}
        </Box>

        {!isRoot && onRemove && (
          <IconButton size="small" color="error" onClick={onRemove}>
            <RemoveCircleOutlined fontSize="small" />
          </IconButton>
        )}
      </Box>

      {/* Rules */}
      <Stack spacing={1.5}>
        {group.rules.map((rule, idx) => (
          <RuleRow
            key={rule.id}
            rule={rule}
            dimensions={dimensions}
            isFirst={idx === 0}
            groupLogic={group.logic}
            onUpdate={updateRule}
            onRemove={() => removeRule(rule.id)}
          />
        ))}
      </Stack>

      {/* Nested groups */}
      {(group.groups ?? []).length > 0 && (
        <Stack spacing={1.5} sx={{ mt: 1.5 }}>
          {(group.groups ?? []).map((nested) => (
            <ConditionGroupBlock
              key={nested.id}
              group={nested}
              dimensions={dimensions}
              depth={depth + 1}
              maxDepth={maxDepth}
              onUpdate={updateNestedGroup}
              onRemove={() => removeNestedGroup(nested.id)}
            />
          ))}
        </Stack>
      )}

      {/* Footer actions */}
      <Box sx={{ display: 'flex', gap: 1, mt: 1.5 }}>
        <Button
          size="small"
          startIcon={<AddIcon />}
          onClick={addRule}
          variant="outlined"
          color="inherit"
          sx={{ fontSize: 12 }}
        >
          Add rule
        </Button>
        {depth < maxDepth && (
          <Button
            size="small"
            startIcon={<AddIcon />}
            onClick={addNestedGroup}
            variant="outlined"
            color="secondary"
            sx={{ fontSize: 12 }}
          >
            Add group
          </Button>
        )}
      </Box>
    </Paper>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ConditionBuilderField
// ─────────────────────────────────────────────────────────────────────────────

function ConditionBuilderField({
  field,
  onChange,
}: {
  field: WizardField;
  onChange: (key: keyof SegmentFormData, value: string) => void;
}) {
  const cfg = field.conditionConfig!;
  const [group, setGroup] = useState<ConditionGroup>(cfg.defaultGroup);

  const handleUpdate = (updated: ConditionGroup) => {
    setGroup(updated);
    onChange(field.name as keyof SegmentFormData, JSON.stringify(updated));
  };

  return (
    <Box>
      {field.description && (
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1.5 }}>
          {field.description}
        </Typography>
      )}
      <ConditionGroupBlock
        group={group}
        dimensions={cfg.dimensions}
        depth={1}
        maxDepth={cfg.maxDepth}
        isRoot
        onUpdate={handleUpdate}
      />
    </Box>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// FieldRenderer
// ─────────────────────────────────────────────────────────────────────────────

function FieldRenderer({
  field,
  value,
  onChange,
}: {
  field: WizardField;
  value: string | number | boolean;
  onChange: (key: keyof SegmentFormData, value: string | number | boolean) => void;
}) {
  const {
    name: _name,
    label,
    type,
    placeholder,
    description,
    options,
    defaultValue,
    validation,
  } = field;
  const name = _name as keyof SegmentFormData;
  const strVal = value !== undefined && value !== '' ? String(value) : '';
  const numVal = typeof value === 'number' ? value : '';

  if (type === 'conditionBuilder') {
    return <ConditionBuilderField field={field} onChange={(k, v) => onChange(k, v)} />;
  }

  if (type === 'select') {
    return (
      <TextField
        select
        fullWidth
        size="small"
        label={label}
        value={strVal}
        required={field.required}
        placeholder={placeholder}
        onChange={(e) => onChange(name, e.target.value)}
      >
        {(options ?? []).map((o) => (
          <MenuItem key={o.value} value={o.value}>
            {o.label}
          </MenuItem>
        ))}
      </TextField>
    );
  }

  if (type === 'multiselect') {
    const selected = strVal ? strVal.split(',').filter(Boolean) : [];
    const toggle = (v: string) => {
      const next = selected.includes(v) ? selected.filter((x) => x !== v) : [...selected, v];
      onChange(name, next.join(','));
    };
    return (
      <Box>
        <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: 'block' }}>
          {label}
          {field.required ? ' *' : ''}
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
          {(options ?? []).map((o) => (
            <Chip
              key={o.value}
              label={o.label}
              clickable
              size="small"
              color={selected.includes(o.value) ? 'primary' : 'default'}
              variant={selected.includes(o.value) ? 'filled' : 'outlined'}
              onClick={() => toggle(o.value)}
            />
          ))}
        </Box>
        {description && (
          <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
            {description}
          </Typography>
        )}
      </Box>
    );
  }

  if (type === 'number') {
    const displayVal = numVal !== '' ? numVal : defaultValue !== undefined ? defaultValue : '';
    return (
      <TextField
        fullWidth
        size="small"
        type="number"
        label={label}
        value={displayVal}
        placeholder={placeholder}
        required={field.required}
        helperText={description ?? validation?.message ?? ''}
        onChange={(e) => onChange(name, Number(e.target.value))}
      />
    );
  }

  if (type === 'date') {
    return (
      <TextField
        fullWidth
        size="small"
        type="date"
        label={label}
        value={strVal}
        required={field.required}
        slotProps={{ inputLabel: { shrink: true } }}
        helperText={description}
        onChange={(e) => onChange(name, e.target.value)}
      />
    );
  }

  if (type === 'toggle') {
    const checked =
      value === 'true' ||
      value === 1 ||
      (value === '' || value === undefined ? Boolean(defaultValue) : false);
    return (
      <Box>
        <FormControlLabel
          control={
            <Switch
              checked={checked}
              onChange={(e) => onChange(name, e.target.checked ? 'true' : 'false')}
            />
          }
          label={label}
        />
        {description && (
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: 'block', ml: 6.5, mt: -0.5 }}
          >
            {description}
          </Typography>
        )}
      </Box>
    );
  }

  if (type === 'radio') {
    // AI model — rich cards
    if (name === 'ai_model') {
      const activeVal = strVal || String(defaultValue ?? '');
      return (
        <Box>
          {description && (
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1.5 }}>
              {description}
            </Typography>
          )}
          <Stack spacing={1.5}>
            {AI_MODEL_META.map((m) => {
              const selected = activeVal === m.value;
              return (
                <Paper
                  key={m.value}
                  variant="outlined"
                  onClick={() => onChange(name, m.value)}
                  sx={{
                    p: 1.5,
                    cursor: 'pointer',
                    borderRadius: 2,
                    borderColor: selected ? 'primary.main' : 'divider',
                    bgcolor: selected ? 'action.selected' : 'transparent',
                    transition: 'border-color 0.2s, background-color 0.2s',
                    '&:hover': { borderColor: 'primary.main' },
                  }}
                >
                  <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                    {/* Custom radio dot */}
                    <Box
                      sx={{
                        mt: 0.3,
                        width: 16,
                        height: 16,
                        borderRadius: '50%',
                        border: '2px solid',
                        flexShrink: 0,
                        borderColor: selected ? 'primary.main' : 'text.disabled',
                        bgcolor: selected ? 'primary.main' : 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {selected && (
                        <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: 'white' }} />
                      )}
                    </Box>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: selected ? 600 : 400 }}>
                        {m.label}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {m.description}
                      </Typography>
                    </Box>
                  </Box>
                </Paper>
              );
            })}
          </Stack>
        </Box>
      );
    }

    // Generic radio
    return (
      <FormControl>
        <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
          {label}
        </Typography>
        <RadioGroup value={strVal} onChange={(e) => onChange(name, e.target.value)}>
          {(options ?? []).map((o) => (
            <FormControlLabel
              key={o.value}
              value={o.value}
              control={<Radio size="small" />}
              label={o.label}
            />
          ))}
        </RadioGroup>
      </FormControl>
    );
  }

  // text / fallback
  return (
    <TextField
      fullWidth
      size="small"
      label={label}
      value={strVal}
      placeholder={placeholder}
      required={field.required}
      helperText={description}
      onChange={(e) => onChange(name, e.target.value)}
    />
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Rule-based layout
// ─────────────────────────────────────────────────────────────────────────────

function RuleBasedConditions({
  formData,
  onChange,
}: {
  formData: SegmentFormData;
  onChange: (k: keyof SegmentFormData, v: string | number | boolean) => void;
}) {
  const data = formData as Record<string, string | number | boolean>;
  const allFields = STEP_3_RULE_BASED_FIELDS;
  const builderField = allFields[0];
  const quickFields = allFields.slice(1);

  if (!builderField) return null;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box>
        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
          {builderField.label}
        </Typography>
        <FieldRenderer
          field={builderField}
          value={data[builderField.name] ?? ''}
          onChange={onChange}
        />
      </Box>

      <Divider />

      <Box>
        <Typography variant="subtitle2" sx={{ mb: 0.5, fontWeight: 600 }}>
          Quick filters
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
          Shortcut overrides applied on top of the condition builder above.
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          {quickFields.map((field) => (
            <FieldRenderer
              key={field.name}
              field={field}
              value={data[field.name] ?? ''}
              onChange={onChange}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Dynamic real-time layout
// ─────────────────────────────────────────────────────────────────────────────

function DynamicConditions({
  formData,
  onChange,
}: {
  formData: SegmentFormData;
  onChange: (k: keyof SegmentFormData, v: string | number | boolean) => void;
}) {
  const data = formData as Record<string, string | number | boolean>;
  const mainFields = STEP_3_DYNAMIC_FIELDS.filter((f) => f.type !== 'toggle');
  const toggleField = STEP_3_DYNAMIC_FIELDS.find((f) => f.type === 'toggle');

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2.5 }}>
        {mainFields.map((field) => (
          <FieldRenderer
            key={field.name}
            field={field}
            value={data[field.name] ?? ''}
            onChange={onChange}
          />
        ))}
      </Box>

      {toggleField && (
        <>
          <Divider />
          <FieldRenderer
            field={toggleField}
            value={data[toggleField.name] ?? ''}
            onChange={onChange}
          />
        </>
      )}
    </Box>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// AI-based layout
// ─────────────────────────────────────────────────────────────────────────────

function AiConditions({
  formData,
  onChange,
}: {
  formData: SegmentFormData;
  onChange: (k: keyof SegmentFormData, v: string | number | boolean) => void;
}) {
  const data = formData as Record<string, string | number | boolean>;
  const modelField = STEP_3_AI_FIELDS.find((f) => f.name === 'ai_model')!;
  const configFields = STEP_3_AI_FIELDS.filter((f) => f.name !== 'ai_model' && f.type !== 'toggle');
  const toggleField = STEP_3_AI_FIELDS.find((f) => f.type === 'toggle');

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box>
        <Typography variant="subtitle2" sx={{ mb: 0.5, fontWeight: 600 }}>
          {modelField.label}
        </Typography>
        <FieldRenderer field={modelField} value={data[modelField.name] ?? ''} onChange={onChange} />
      </Box>

      <Divider />

      <Box>
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
          Model configuration
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2.5 }}>
          {configFields.map((field) => (
            <FieldRenderer
              key={field.name}
              field={field}
              value={data[field.name] ?? ''}
              onChange={onChange}
            />
          ))}
        </Box>
      </Box>

      {toggleField && (
        <>
          <Divider />
          <FieldRenderer
            field={toggleField}
            value={data[toggleField.name] ?? ''}
            onChange={onChange}
          />
        </>
      )}
    </Box>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// resolveFields (exported)
// ─────────────────────────────────────────────────────────────────────────────

export function resolveFields(segmentType: string | undefined): WizardField[] {
  switch (segmentType) {
    case 'rule_based':
      return STEP_3_RULE_BASED_FIELDS;
    case 'real_time':
      return STEP_3_DYNAMIC_FIELDS;
    case 'ai_based':
      return STEP_3_AI_FIELDS;
    default:
      return [];
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// SegmentCondition — main step
// ─────────────────────────────────────────────────────────────────────────────

const SEGMENT_TYPE_LABEL: Record<string, string> = {
  rule_based: 'Rule-based conditions',
  real_time: 'Dynamic real-time conditions',
  ai_based: 'AI-based conditions',
};

const SegmentCondition = ({
  formData,
  onChange,
}: {
  formData: SegmentFormData;
  onChange: (key: keyof SegmentFormData, value: string | number | boolean) => void;
}) => {
  const segmentType = formData.segmentType as string | undefined;

  if (!segmentType) {
    return (
      <Alert severity="warning" variant="outlined">
        No segment type selected. Go back to Step 2 and choose a segment type before configuring
        conditions.
      </Alert>
    );
  }

  return (
    <Box>
      <Typography variant="subtitle1" sx={{ mb: 3, fontWeight: 600 }}>
        {SEGMENT_TYPE_LABEL[segmentType] ?? 'Conditions'}
      </Typography>

      {segmentType === 'rule_based' && (
        <RuleBasedConditions formData={formData} onChange={onChange} />
      )}
      {segmentType === 'real_time' && <DynamicConditions formData={formData} onChange={onChange} />}
      {segmentType === 'ai_based' && <AiConditions formData={formData} onChange={onChange} />}
    </Box>
  );
};

export default SegmentCondition;
