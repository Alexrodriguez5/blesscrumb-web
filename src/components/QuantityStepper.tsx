import { MinusIcon, PlusIcon } from './Icons';
import './QuantityStepper.css';

interface Props {
  value: number;
  min?: number;
  max: number;
  onChange: (v: number) => void;
  label: string;
  disabled?: boolean;
  size?: 'm' | 's';
}

export function QuantityStepper({ value, min = 1, max, onChange, label, disabled, size = 'm' }: Props) {
  const set = (v: number) => onChange(Math.min(max, Math.max(min, Math.floor(v) || min)));
  return (
    <div className={`stepper stepper-${size}`} role="group" aria-label={label}>
      <button type="button" onClick={() => set(value - 1)} disabled={disabled || value <= min} aria-label="Quitar una">
        <MinusIcon />
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={value}
        disabled={disabled}
        aria-label="Cantidad"
        onChange={(e) => set(Number(e.target.value))}
        onFocus={(e) => e.target.select()}
      />
      <button type="button" onClick={() => set(value + 1)} disabled={disabled || value >= max} aria-label="Agregar una">
        <PlusIcon />
      </button>
    </div>
  );
}
