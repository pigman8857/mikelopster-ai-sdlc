const MIN = 1;
const MAX = 99;

type QuantityStepperProps = {
  value: number;
  onChange: (value: number) => void;
};

export function QuantityStepper({ value, onChange }: QuantityStepperProps) {
  const button = "ds-quantity-button cursor-pointer disabled:cursor-default disabled:text-(--c-muted)";

  return (
    <div role="group" aria-label="Quantity" className="flex items-center gap-1">
      <button type="button" className={button} aria-label="Decrease quantity" disabled={value <= MIN} onClick={() => onChange(value - 1)}>−</button>
      <output className="ds-quantity-value min-w-8 text-center">{value}</output>
      <button type="button" className={button} aria-label="Increase quantity" disabled={value >= MAX} onClick={() => onChange(value + 1)}>+</button>
    </div>
  );
}
