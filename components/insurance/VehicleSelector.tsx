"use client";

import { CalendarDays, CarFront, ChevronDown, Tag, type LucideIcon } from "lucide-react";
import { useId, useMemo } from "react";
import { vehicleForm } from "@/content/vehicle-form";
import { CAR_MAX, TRIM_MAX } from "@/lib/params";
import { modelsForBrand, yearsForModel } from "@/lib/vehicle";
import type { VehicleCatalog, VehicleSelection } from "@/lib/types";
import { cx } from "@/lib/cx";

export interface VehicleDraft {
  brandId: string;
  modelId: string;
  year: number | null;
  /** Optional sub-model / engine size (free text, X8). */
  trim?: string;
  /** Set (even to "") while the customer types a car that is not in the lists. */
  typed?: string;
}

/** Value of the "type it yourself" option. It is never stored in the draft. */
const TYPE_IT = "__typed";

export const emptyDraft: VehicleDraft = { brandId: "", modelId: "", year: null };

export function draftToSelection(d: VehicleDraft): VehicleSelection | null {
  return d.typed === undefined && d.brandId && d.modelId && d.year ? { brandId: d.brandId, modelId: d.modelId, year: d.year } : null;
}

interface Props {
  catalog: VehicleCatalog;
  value: VehicleDraft;
  onChange: (next: VehicleDraft) => void;
  layout?: "row" | "stack";
  /** Limit choices to battery-electric models. */
  evOnly?: boolean;
  /** Decorative icon tile inside each select (homepage quick quote). */
  withIcons?: boolean;
  /** Offer "type it yourself" at the end of each list. */
  allowTyped?: boolean;
  className?: string;
}

function SelectField(props: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
  placeholder: string;
  options: { value: string; label: string }[];
  icon?: LucideIcon;
}) {
  const Icon = props.icon;
  return (
    <div className="min-w-0 flex-1">
      <label htmlFor={props.id} className="field-label">
        {props.label}
      </label>
      <div className="relative">
        {Icon && (
          <span aria-hidden className="pointer-events-none absolute left-1.5 top-1.5 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-navy-100 bg-navy-50 text-navy-600">
            <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </span>
        )}
        <select
          id={props.id}
          className={cx("field-select", Icon && "pl-[52px]")}
          value={props.value}
          disabled={props.disabled}
          onChange={(e) => props.onChange(e.target.value)}
        >
          <option value="">{props.placeholder}</option>
          {props.options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" />
      </div>
    </div>
  );
}

export function VehicleSelector({ catalog, value, onChange, layout = "row", evOnly = false, withIcons = false, allowTyped = false, className }: Props) {
  const id = useId();
  const brandOptions = useMemo(
    () => (evOnly ? catalog.brands.filter((b) => modelsForBrand(catalog, b.id).some((m) => m.powertrain === "EV")) : catalog.brands),
    [catalog, evOnly],
  );
  const modelOptions = useMemo(() => {
    if (!value.brandId) return [];
    const all = modelsForBrand(catalog, value.brandId);
    return evOnly ? all.filter((m) => m.powertrain === "EV") : all;
  }, [catalog, value.brandId, evOnly]);
  const model = modelOptions.find((m) => m.id === value.modelId);
  const yearOptions = useMemo(() => (model ? yearsForModel(model, new Date().getFullYear()) : []), [model]);

  const words = vehicleForm.typed;
  const typeIt = (label: string) => (allowTyped ? [{ value: TYPE_IT, label }] : []);
  // Start the box with what is already chosen, so nothing has to be typed twice.
  const startTyping = () => {
    const brand = catalog.brands.find((b) => b.id === value.brandId);
    const typed = [brand?.name, model?.name, value.trim?.trim()].filter(Boolean).join(" ");
    onChange({ ...value, typed: typed ? `${typed} `.slice(0, CAR_MAX) : "" });
  };

  if (value.typed !== undefined) {
    return (
      <div className={cx("min-w-0", className)}>
        <label htmlFor={`${id}-typed`} className="field-label">
          {words.label}
        </label>
        <input
          id={`${id}-typed`}
          className="field-input"
          type="text"
          autoFocus
          autoComplete="off"
          enterKeyHint="done"
          maxLength={CAR_MAX}
          placeholder={words.placeholder}
          value={value.typed}
          onChange={(e) => onChange({ ...value, typed: e.target.value })}
        />
        <button type="button" className="mt-1 min-h-[44px] text-sm font-medium text-brand-700 underline" onClick={() => onChange({ ...value, typed: undefined })}>
          {words.back}
        </button>
      </div>
    );
  }

  return (
    <div className={cx("flex gap-3", layout === "row" ? "flex-col sm:flex-row" : "flex-col", className)}>
      <SelectField
        id={`${id}-brand`}
        label="ยี่ห้อรถ"
        placeholder="เลือกยี่ห้อ"
        icon={withIcons ? Tag : undefined}
        value={value.brandId}
        options={[...brandOptions.map((b) => ({ value: b.id, label: b.name })), ...typeIt(words.brandOption)]}
        onChange={(brandId) => (brandId === TYPE_IT ? startTyping() : onChange({ brandId, modelId: "", year: null }))}
      />
      <SelectField
        id={`${id}-model`}
        label="รุ่นรถ"
        placeholder={value.brandId ? "เลือกรุ่น" : "เลือกยี่ห้อก่อน"}
        icon={withIcons ? CarFront : undefined}
        value={value.modelId}
        disabled={!value.brandId}
        options={[...modelOptions.map((m) => ({ value: m.id, label: m.name })), ...typeIt(words.modelOption)]}
        onChange={(modelId) => (modelId === TYPE_IT ? startTyping() : onChange({ ...value, modelId, year: null, trim: "" }))}
      />
      <SelectField
        id={`${id}-year`}
        label="ปีรถ"
        placeholder={value.modelId ? "เลือกปี" : "เลือกรุ่นก่อน"}
        icon={withIcons ? CalendarDays : undefined}
        value={value.year ? String(value.year) : ""}
        disabled={!value.modelId}
        options={[...yearOptions.map((y) => ({ value: String(y), label: String(y) })), ...typeIt(words.yearOption)]}
        onChange={(y) => (y === TYPE_IT ? startTyping() : onChange({ ...value, year: y ? Number(y) : null }))}
      />
      {/* X8: optional free text, carried in the URL and the LINE message only. */}
      <div className="min-w-0 flex-1">
        <label htmlFor={`${id}-trim`} className="field-label">
          {vehicleForm.trim.label}
        </label>
        <input
          id={`${id}-trim`}
          className="field-input"
          type="text"
          autoComplete="off"
          enterKeyHint="done"
          maxLength={TRIM_MAX}
          placeholder={vehicleForm.trim.placeholder}
          aria-describedby={`${id}-trim-hint`}
          value={value.trim ?? ""}
          onChange={(e) => onChange({ ...value, trim: e.target.value })}
        />
        <p id={`${id}-trim-hint`} className="mt-1 text-xs text-navy-500">
          {vehicleForm.trim.hint}
        </p>
      </div>
    </div>
  );
}
