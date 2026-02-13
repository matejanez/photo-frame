export type DisplayOrder = "random" | "newest" | "oldest" | "alphabetical";
export type TransitionType = "fade" | "crossfade" | "slide";
export type FitMode = "contain" | "cover";
export type TemperatureUnit = "celsius" | "fahrenheit";
export type RefreshInterval = 15 | 30 | 60 | 120 | 0; // 0 = never

export interface SlideshowSettings {
  folderId: string | null;
  folderName: string | null;
  displayOrder: DisplayOrder;
  slideDuration: number; // seconds
  transition: TransitionType;
  fitMode: FitMode;
  showFilename: boolean;
  showTimeWidget: boolean;
  showWeatherWidget: boolean;
  temperatureUnit: TemperatureUnit;
  refreshInterval: RefreshInterval; // minutes
  scheduleEnabled: boolean;
  scheduleStart: string; // "HH:MM" format
  scheduleEnd: string;   // "HH:MM" format
}

export const DEFAULT_SETTINGS: SlideshowSettings = {
  folderId: null,
  folderName: null,
  displayOrder: "random",
  slideDuration: 10,
  transition: "crossfade",
  fitMode: "contain",
  showFilename: false,
  showTimeWidget: true,
  showWeatherWidget: true,
  temperatureUnit: "celsius",
  refreshInterval: 30,
  scheduleEnabled: false,
  scheduleStart: "08:00",
  scheduleEnd: "20:00",
};
