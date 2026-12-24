import s from "./tools.module.css";
type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};
export function Field({
  label,
  value,
  onChange,
  rows,
  placeholder,
}: { rows?: number; placeholder?: string } & Props) {
  const attrs = { value, placeholder, maxLength: rows ? 8000 : 300 };
  return (
    <label>
      {label}
      {rows ? (
        <textarea
          rows={rows}
          {...attrs}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input {...attrs} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}
export function Choice({
  label,
  value,
  onChange,
  options,
}: Props & { options: readonly string[] }) {
  return (
    <label>
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((name) => (
          <option key={name}>{name}</option>
        ))}
      </select>
    </label>
  );
}
export function Colors({
  colors,
  onChange,
}: {
  colors: string[];
  onChange: (colors: string[]) => void;
}) {
  return (
    <div className={s.colors}>
      {colors.map((color, i) => (
        <label key={i}>
          Color {i + 1}
          <input
            type="color"
            value={color}
            onChange={(e) =>
              onChange(colors.map((c, j) => (i === j ? e.target.value : c)))
            }
          />
          <small>{color}</small>
        </label>
      ))}
    </div>
  );
}
