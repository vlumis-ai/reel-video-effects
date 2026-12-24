// Vlumis brand palette — swap values here to restyle every effect at once.
export const brand = {
  ink: "#1E1408",
  gold: "#B8853A",
  cream: "#FAF6F0",
  teal: "#4A8B7E",
  deepTeal: "#2D6B5E",
  rust: "#A65B2A",
  sand: "#D9B779",
  darkBrown: "#2D1A0A",
};

// Vazirmatn covers Latin + Persian. Load it in Root.tsx with
// @remotion/google-fonts/Vazirmatn when network allows; otherwise the fallbacks are used.
export const fontFamily =
  "Vazirmatn, 'SF Pro Display', -apple-system, 'Helvetica Neue', Arial, sans-serif";

// Reel canvas
export const REEL = { width: 1080, height: 1920, fps: 30 };

// Persian/Arabic text → right-to-left
export const dirOf = (text: string): "rtl" | "ltr" =>
  /[\u0600-\u06FF]/.test(text) ? "rtl" : "ltr";
