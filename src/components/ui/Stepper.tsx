import { Icon } from './Icon';

type StepperProps = {
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
};

export function Stepper({ label, hint, value, min, max, onChange }: StepperProps) {
  return (
    <div className="traveller-row" role="group" aria-label={label}>
      <div><strong>{label}</strong><small>{hint}</small></div>
      <div className="stepper">
        <button type="button" className="step-btn" aria-label={`${label} −1`} disabled={value <= min} onClick={() => onChange(value - 1)}><Icon name="minus" /></button>
        <output>{value}</output>
        <button type="button" className="step-btn" aria-label={`${label} +1`} disabled={value >= max} onClick={() => onChange(value + 1)}><Icon name="plus" /></button>
      </div>
    </div>
  );
}
