import { type LucideIcon } from "lucide-react";
import { type ReactNode } from "react";
import { cn } from "../lib/cn";

export type Notice = { type: "success" | "error"; text: string } | null;
export type Poster = { title: string; subtitle: string; url: string; code: string } | null;

export function Page({ children }: { children: ReactNode }) {
  return <div className="space-y-5 px-5 pt-5">{children}</div>;
}

export function AdminPage({ children }: { children: ReactNode }) {
  return <div className="space-y-5">{children}</div>;
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn("rounded-lg border border-stone-200 bg-white p-4", className)}>{children}</section>;
}

export function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="text-xs font-semibold text-emerald-800">{eyebrow}</p>
      <h2 className="mt-1 text-balance text-xl font-semibold leading-tight">{title}</h2>
    </div>
  );
}

export function DetailHeader({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-stone-200 pb-3">
      <span className="text-sm font-semibold text-emerald-800">{label}</span>
      <span className="text-sm font-medium tabular-nums text-stone-600">{value}</span>
    </div>
  );
}

export function ActionCard({ icon: Icon, title, body, onClick }: { icon: LucideIcon; title: string; body: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="rounded-lg border border-stone-200 bg-white p-4 text-left transition-colors duration-150 hover:border-emerald-900">
      <Icon className="size-6 text-emerald-800" aria-hidden="true" />
      <span className="mt-3 block text-base font-semibold">{title}</span>
      <span className="mt-1 block text-pretty text-sm leading-5 text-stone-600">{body}</span>
    </button>
  );
}

export function Metric({ label, value, light = false }: { label: string; value: string | number; light?: boolean }) {
  return (
    <div className={cn("rounded-lg p-3", light ? "bg-stone-100 text-stone-950" : "bg-emerald-900 text-white")}>
      <p className={cn("text-xs", light ? "text-stone-500" : "text-emerald-100")}>{label}</p>
      <p className="mt-1 truncate text-sm font-semibold tabular-nums">{value}</p>
    </div>
  );
}

export function MetricCard({ label, value }: { label: string; value: string | number }) {
  return (
    <Card>
      <p className="text-sm text-stone-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold tabular-nums">{value}</p>
    </Card>
  );
}

export function PrimaryButton({ icon: Icon, label, onClick, full = false }: { icon: LucideIcon; label: string; onClick: () => void; full?: boolean }) {
  return (
    <button type="button" onClick={onClick} className={cn("inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-emerald-900 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-800", full && "w-full")}>
      <Icon className="size-4" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

export function SecondaryButton({ icon: Icon, label, onClick, full = false, dark = false }: { icon: LucideIcon; label: string; onClick: () => void; full?: boolean; dark?: boolean }) {
  return (
    <button type="button" onClick={onClick} className={cn("inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors duration-150", dark ? "border-white/50 bg-white text-stone-950" : "border-stone-300 bg-white text-stone-900 hover:border-emerald-900", full && "w-full")}>
      <Icon className="size-4" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

export function SmallButton({ label, onClick }: { label: string; onClick: () => void }) {
  return <button type="button" onClick={onClick} className="rounded-md border border-stone-300 bg-white px-3 py-1.5 text-sm font-semibold text-stone-800 hover:border-emerald-900">{label}</button>;
}

export function FormField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="mt-3 block">
      <span className="text-sm font-medium text-stone-700">{label}</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} className="mt-1 h-11 w-full rounded-lg border border-stone-300 bg-white px-3 text-sm outline-none focus:border-emerald-900" />
    </label>
  );
}

export function TextArea({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="mt-3 block">
      <span className="text-sm font-medium text-stone-700">{label}</span>
      <textarea value={value} onChange={(event) => onChange(event.target.value)} rows={3} className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-900" />
    </label>
  );
}

export function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: string[] }) {
  return (
    <label className="mt-3 block">
      <span className="text-sm font-medium text-stone-700">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className="mt-1 h-11 w-full rounded-lg border border-stone-300 bg-white px-3 text-sm outline-none focus:border-emerald-900">
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </label>
  );
}

export function Info({ icon: Icon, text }: { icon: LucideIcon; text: string }) {
  return (
    <div className="mt-3 flex items-start gap-3 text-sm text-stone-700">
      <Icon className="mt-0.5 size-4 shrink-0 text-emerald-800" aria-hidden="true" />
      <span className="text-pretty leading-5">{text}</span>
    </div>
  );
}

export function PosterBox({ poster, onClose }: { poster: Poster; onClose: () => void }) {
  if (!poster) return null;
  return (
    <Card className="border-stone-900">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold">专属邀约海报/链接</p>
          <p className="mt-1 text-sm text-stone-600">{poster.subtitle}</p>
        </div>
        <SmallButton label="收起" onClick={onClose} />
      </div>
      <div className="poster-sheet mt-4 rounded-lg border border-stone-200 bg-[#f8faf6] p-5">
        <h3 className="text-balance text-2xl font-semibold">{poster.title}</h3>
        <p className="mt-3 break-all text-xs text-stone-600">{poster.url}</p>
        <div className="mt-5 flex items-end justify-between">
          <span className="font-semibold tabular-nums">{poster.code}</span>
          <QrMark />
        </div>
      </div>
    </Card>
  );
}

export function QrMark() {
  return (
    <div className="grid size-16 grid-cols-7 gap-0.5 rounded-md border border-stone-300 bg-white p-1" aria-hidden="true">
      {Array.from({ length: 49 }).map((_, index) => <span key={index} className={cn("rounded-[1px]", qrCells.has(index) ? "bg-stone-950" : "bg-transparent")} />)}
    </div>
  );
}

export function Empty({ text }: { text: string }) {
  return <Card><p className="text-sm text-stone-600">{text}</p></Card>;
}

export function Price({ label, value, muted = false, currency }: { label: string; value: number; muted?: boolean; currency: (value: number) => string }) {
  return (
    <div className={cn("rounded-lg border p-3", muted ? "border-stone-200 bg-stone-50 text-stone-500" : "border-orange-700 bg-orange-50 text-orange-950")}>
      <p className="text-xs">{label}</p>
      <p className="mt-1 text-lg font-semibold tabular-nums">{currency(value)}</p>
    </div>
  );
}

const qrCells = new Set([0, 1, 2, 4, 5, 6, 7, 9, 11, 13, 14, 15, 16, 18, 19, 20, 22, 24, 27, 28, 30, 31, 33, 35, 36, 38, 40, 41, 42, 44, 46, 48]);
