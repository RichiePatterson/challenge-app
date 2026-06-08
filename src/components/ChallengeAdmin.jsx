import React from "react";
import { ENABLE_V2_FEATURES } from "../lib/v2config";

// Admin UI scaffold for managing challenges.
// Visible only when `ENABLE_V2_FEATURES` is true.
// TODOs:
// - Add list/create/edit/delete flows for `challenges` (server-side SQL only after approval).
// - Wire uploads for banners via `BannerUpload` component.
// - Respect existing admin guard (do not change current admin flows).

export default function ChallengeAdmin() {
  if (!ENABLE_V2_FEATURES) return null;

  return (
    <div className="v2-challenge-admin">
      <h2>V2: Challenge Admin (development)</h2>
      <p>This is a scaffold. No production data will be modified.</p>
      {/* TODO: build challenge builder UI here */}
    </div>
  );
}
