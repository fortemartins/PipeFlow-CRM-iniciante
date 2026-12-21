import { Search, X } from "lucide-react";
import { useId } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectField } from "@/components/ui/select-field";
import { EMPTY_LEAD_FILTERS, hasActiveFilters, type LeadFilters } from "@/lib/leads";
import { LEAD_STATUSES, type User } from "@/lib/types";

const statusOptions = [
  { value: "todos" as const, label: "Todos os status" },
  ...LEAD_STATUSES.map(({ id, label }) => ({ value: id, label })),
];

type LeadsFiltersProps = {
  filters: LeadFilters;
  onChange: (filters: LeadFilters) => void;
  owners: User[];
};

export function LeadsFilters({ filters, onChange, owners }: LeadsFiltersProps) {
  const baseId = useId();
  const set = <K extends keyof LeadFilters>(key: K, value: LeadFilters[K]) =>
    onChange({ ...filters, [key]: value });

  const ownerOptions = [
    { value: "todos", label: "Todos" },
    ...owners.map((user) => ({ value: user.id, label: user.name })),
  ];

  return (
    <div className="space-y-3">
      <div role="search" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-6">
        <div className="grid gap-2 sm:col-span-2">
          <Label htmlFor={`${baseId}-query`}>Buscar</Label>
          <div className="relative">
            <Search
              className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
              aria-hidden="true"
            />
            <Input
              id={`${baseId}-query`}
              type="search"
              className="h-10 pl-9"
              placeholder="Nome ou empresa"
              value={filters.query}
              onChange={(event) => set("query", event.target.value)}
            />
          </div>
        </div>
        <SelectField
          id={`${baseId}-status`}
          label="Status"
          value={filters.status}
          options={statusOptions}
          onChange={(value) => set("status", value)}
        />
        <SelectField
          id={`${baseId}-owner`}
          label="Responsável"
          value={filters.ownerId}
          options={ownerOptions}
          onChange={(value) => set("ownerId", value)}
        />
        <div className="grid gap-2">
          <Label htmlFor={`${baseId}-from`}>Cadastrado de</Label>
          <Input
            id={`${baseId}-from`}
            type="date"
            className="h-10"
            max={filters.to || undefined}
            value={filters.from}
            onChange={(event) => set("from", event.target.value)}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${baseId}-to`}>Até</Label>
          <Input
            id={`${baseId}-to`}
            type="date"
            className="h-10"
            min={filters.from || undefined}
            value={filters.to}
            onChange={(event) => set("to", event.target.value)}
          />
        </div>
      </div>
      {hasActiveFilters(filters) ? (
        <Button variant="ghost" size="sm" onClick={() => onChange(EMPTY_LEAD_FILTERS)}>
          <X aria-hidden="true" />
          Limpar filtros
        </Button>
      ) : null}
    </div>
  );
}
