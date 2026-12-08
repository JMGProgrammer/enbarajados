export const DEPARTMENTS = [
  { slug: "artigas", name: "Artigas" },
  { slug: "canelones", name: "Canelones" },
  { slug: "cerro-largo", name: "Cerro Largo" },
  { slug: "colonia", name: "Colonia" },
  { slug: "durazno", name: "Durazno" },
  { slug: "flores", name: "Flores" },
  { slug: "florida", name: "Florida" },
  { slug: "lavalleja", name: "Lavalleja" },
  { slug: "maldonado", name: "Maldonado" },
  { slug: "montevideo", name: "Montevideo" },
  { slug: "paysandu", name: "Paysandú" },
  { slug: "rio-negro", name: "Río Negro" },
  { slug: "rivera", name: "Rivera" },
  { slug: "rocha", name: "Rocha" },
  { slug: "salto", name: "Salto" },
  { slug: "san-jose", name: "San José" },
  { slug: "soriano", name: "Soriano" },
  { slug: "tacuarembo", name: "Tacuarembó" },
  { slug: "treinta-y-tres", name: "Treinta y Tres" },
] as const;

export type DepartmentSlug = (typeof DEPARTMENTS)[number]["slug"];

export function departmentName(slug: string): string | undefined {
  return DEPARTMENTS.find((department) => department.slug === slug)?.name;
}
