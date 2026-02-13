"use client";

import type { SlideshowSettings, DisplayOrder, TransitionType, FitMode, TemperatureUnit, RefreshInterval } from "@/types/settings";

interface SettingsFormProps {
  settings: SlideshowSettings;
  onChange: (update: Partial<SlideshowSettings>) => void;
}

function Select<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <div className="flex items-center justify-between py-3">
      <span className="text-sm text-white/80">{label}</span>
      <select
        value={value}
        onChange={(e) => {
          const v = e.target.value;
          onChange(
            typeof value === "number" ? (Number(v) as T) : (v as T)
          );
        }}
        className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white focus:border-blue-500 focus:outline-none"
      >
        {options.map((opt) => (
          <option key={String(opt.value)} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between py-3">
      <span className="text-sm text-white/80">{label}</span>
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 rounded-full transition-colors ${
          checked ? "bg-blue-600" : "bg-white/20"
        }`}
      >
        <span
          className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}

export function SettingsForm({ settings, onChange }: SettingsFormProps) {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-white/40">
          Slideshow
        </h2>
        <div className="divide-y divide-white/5 rounded-xl bg-white/5 px-4">
          <Select<DisplayOrder>
            label="Display order"
            value={settings.displayOrder}
            onChange={(v) => onChange({ displayOrder: v })}
            options={[
              { value: "random", label: "Random" },
              { value: "newest", label: "Newest first" },
              { value: "oldest", label: "Oldest first" },
              { value: "alphabetical", label: "Alphabetical" },
            ]}
          />
          <Select<number>
            label="Slide duration"
            value={settings.slideDuration}
            onChange={(v) => onChange({ slideDuration: v })}
            options={[
              { value: 5, label: "5 seconds" },
              { value: 10, label: "10 seconds" },
              { value: 15, label: "15 seconds" },
              { value: 20, label: "20 seconds" },
              { value: 30, label: "30 seconds" },
              { value: 60, label: "1 minute" },
              { value: 120, label: "2 minutes" },
            ]}
          />
          <Select<TransitionType>
            label="Transition"
            value={settings.transition}
            onChange={(v) => onChange({ transition: v })}
            options={[
              { value: "fade", label: "Fade" },
              { value: "crossfade", label: "Crossfade" },
              { value: "slide", label: "Slide" },
            ]}
          />
          <Select<FitMode>
            label="Fit mode"
            value={settings.fitMode}
            onChange={(v) => onChange({ fitMode: v })}
            options={[
              { value: "contain", label: "Contain" },
              { value: "cover", label: "Cover" },
            ]}
          />
        </div>
      </section>

      <section>
        <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-white/40">
          Overlays
        </h2>
        <div className="divide-y divide-white/5 rounded-xl bg-white/5 px-4">
          <Toggle
            label="Show filename"
            checked={settings.showFilename}
            onChange={(v) => onChange({ showFilename: v })}
          />
          <Toggle
            label="Show time"
            checked={settings.showTimeWidget}
            onChange={(v) => onChange({ showTimeWidget: v })}
          />
          <Toggle
            label="Show weather"
            checked={settings.showWeatherWidget}
            onChange={(v) => onChange({ showWeatherWidget: v })}
          />
        </div>
      </section>

      <section>
        <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-white/40">
          Weather
        </h2>
        <div className="divide-y divide-white/5 rounded-xl bg-white/5 px-4">
          <Select<TemperatureUnit>
            label="Temperature unit"
            value={settings.temperatureUnit}
            onChange={(v) => onChange({ temperatureUnit: v })}
            options={[
              { value: "celsius", label: "Celsius" },
              { value: "fahrenheit", label: "Fahrenheit" },
            ]}
          />
        </div>
      </section>

      <section>
        <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-white/40">
          Schedule
        </h2>
        <div className="divide-y divide-white/5 rounded-xl bg-white/5 px-4">
          <Toggle
            label="Enable schedule"
            checked={settings.scheduleEnabled}
            onChange={(v) => onChange({ scheduleEnabled: v })}
          />
          {settings.scheduleEnabled && (
            <>
              <div className="flex items-center justify-between py-3">
                <span className="text-sm text-white/80">Start time</span>
                <input
                  type="time"
                  value={settings.scheduleStart}
                  onChange={(e) => onChange({ scheduleStart: e.target.value })}
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white focus:border-blue-500 focus:outline-none [color-scheme:dark]"
                />
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-sm text-white/80">End time</span>
                <input
                  type="time"
                  value={settings.scheduleEnd}
                  onChange={(e) => onChange({ scheduleEnd: e.target.value })}
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white focus:border-blue-500 focus:outline-none [color-scheme:dark]"
                />
              </div>
              <p className="py-3 text-xs text-white/40">
                Tip: For LCD tablets, combine with your device&apos;s scheduled power on/off setting
              </p>
            </>
          )}
        </div>
      </section>

      <section>
        <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-white/40">
          Data
        </h2>
        <div className="divide-y divide-white/5 rounded-xl bg-white/5 px-4">
          <Select<RefreshInterval>
            label="Refresh photos"
            value={settings.refreshInterval}
            onChange={(v) => onChange({ refreshInterval: v })}
            options={[
              { value: 15, label: "Every 15 min" },
              { value: 30, label: "Every 30 min" },
              { value: 60, label: "Every hour" },
              { value: 120, label: "Every 2 hours" },
              { value: 0, label: "Never" },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
