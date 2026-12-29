type Option<T extends string> = { value: T; label: string };

export const FilterToggle = <T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: Option<T>[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) => (
  <div
    role="group"
    aria-label={label}
    className="inline-flex rounded-full bg-muted p-1"
  >
    {options.map((o) => (
      <button
        key={o.value}
        type="button"
        aria-pressed={value === o.value}
        onClick={() => onChange(o.value)}
        className={`h-9 rounded-full px-5 text-base font-semibold ${
          value === o.value ? "bg-card text-base" : "text-foreground"
        }`}
      >
        {o.label}
      </button>
    ))}
  </div>
);
