import React from "react";
import { useTranslation } from "react-i18next";
import { ToggleSwitch } from "../ui/ToggleSwitch";
import { useOsType } from "../../hooks/useOsType";
import { useSettings } from "../../hooks/useSettings";

interface LowMemoryModeProps {
  descriptionMode?: "inline" | "tooltip";
  grouped?: boolean;
}

export const LowMemoryMode: React.FC<LowMemoryModeProps> = React.memo(
  ({ descriptionMode = "tooltip", grouped = false }) => {
    const { t } = useTranslation();
    const osType = useOsType();
    const { getSetting, updateSetting, isUpdating } = useSettings();

    const enabled = getSetting("low_memory_mode") ?? false;

    // macOS needs its windows for the whole run.
    if (osType === "macos") return null;

    return (
      <ToggleSwitch
        checked={enabled}
        onChange={(enabled) => updateSetting("low_memory_mode", enabled)}
        isUpdating={isUpdating("low_memory_mode")}
        label={t("settings.advanced.lowMemoryMode.label")}
        description={t("settings.advanced.lowMemoryMode.description")}
        descriptionMode={descriptionMode}
        grouped={grouped}
      />
    );
  },
);
