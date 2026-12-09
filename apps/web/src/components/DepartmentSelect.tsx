import { DEPARTMENTS } from "@enbarajados/shared";

interface DepartmentSelectProps {
  value: string;
  onChange: (slug: string) => void;
  disabled?: boolean;
}

/**
 * Selector de departamento: la alternativa textual al mapa interactivo
 * (doc 03 §Accesibilidad). Usa `DEPARTMENTS` de shared, sin fetch.
 */
export function DepartmentSelect({ value, onChange, disabled }: DepartmentSelectProps) {
  return (
    <label className="block text-sm font-medium text-marfil/80">
      Departamento
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        required
        className="mt-1 w-full rounded-lg px-3 py-2 input-game"
      >
        <option value="" disabled>
          Elegí tu departamento
        </option>
        {DEPARTMENTS.map((department) => (
          <option key={department.slug} value={department.slug}>
            {department.name}
          </option>
        ))}
      </select>
    </label>
  );
}
