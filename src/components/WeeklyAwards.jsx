import React from "react";
import { ENABLE_V2_FEATURES } from "../lib/v2config";

// Scaffold component to display weekly Bronze/Silver/Gold progress.
// TODO:
// - Accept props like `userId`, `challengeId` and compute weekly progress.
// - Render visual progress and earned award badges.
// - Do not query new DB tables until migrations are applied and approved.

export default function WeeklyAwards(/* { userId, challengeId } */) {
  if (!ENABLE_V2_FEATURES) return null;

  return (
    <div className="v2-weekly-awards">
      <h3>V2: Weekly Awards (development)</h3>
      <p>Progress towards Bronze / Silver / Gold will display here.</p>
      {/* TODO: implement award calculation and UI */}
    </div>
  );
}
