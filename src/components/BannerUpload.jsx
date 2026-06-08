import React from "react";
import { ENABLE_V2_FEATURES } from "../lib/v2config";

// Banner upload scaffold for challenge banners.
// TODO:
// - Integrate with Supabase Storage `challenge-banners` bucket when ready.
// - Provide client-side preview and upload progress.
// - Store returned path in the `challenges.banner_path` field.

export default function BannerUpload() {
  if (!ENABLE_V2_FEATURES) return null;

  return (
    <div className="v2-banner-upload">
      <h4>V2: Banner Upload (development)</h4>
      <p>Upload UI will be implemented here once Storage is approved.</p>
      {/* TODO: add file input, preview, and upload handler */}
    </div>
  );
}
