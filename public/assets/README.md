# Portrait Asset Slot

To insert Kanishk Chauhan's background-removed portrait:

1. Save the transparent PNG cutout as `public/assets/kanishk-portrait.png`.
2. Open `src/data/profile.ts` and update `PORTRAIT_CONFIG.src` from `null` to `"/assets/kanishk-portrait.png"`.

The hero composition (`src/components/PortraitSlot.tsx`) will automatically switch from the temporary neutral editorial silhouette to the cutout portrait while preserving parallax layering, registration marks, and responsive framing.
