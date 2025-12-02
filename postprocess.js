// This file exports configuration or components for post-processing.
// Currently, post-processing is handled directly in PageLayout.jsx using @react-three/postprocessing.
// We keep this file for future extensibility or custom shader passes.

export const bloomConfig = {
    luminanceThreshold: 1,
    mipmapBlur: true,
    intensity: 1.5
};

export const vignetteConfig = {
    eskil: false,
    offset: 0.1,
    darkness: 1.1
};
