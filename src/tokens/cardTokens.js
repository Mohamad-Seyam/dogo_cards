// Card Design Token System
export const cardTokens = {
  // Dimensions
  dimensions: {
    width: "300px",
    height: "307px",
    borderRadius: "24px", // rounded-3xl
    padding: "24px", // p-6
  },

  // Base Card Styles
  base: {
    backgroundColor: "rgba(15, 21, 35, 0.53)",
    boxShadow: "inset 0 0 62.5px 0 rgba(175, 219, 255, 0.24)",
  },

  // Border Gradient System
  border: {
    thickness: "0.5px",
    gradient: "linear-gradient(180deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 100%)",
    maskComposite: "exclude",
  },

  // Typography Scale
  typography: {
    mainValue: {
      fontSize: "30px", // text-3xl
      fontWeight: "700", // font-bold
      lineHeight: "1",
    },
    label: {
      fontSize: "14px", // text-sm
      opacity: "0.75",
      marginBottom: "16px", // mb-4
    },
    secondary: {
      fontSize: "14px", // text-sm
      fontWeight: "400",
    },
    dropdown: {
      fontSize: "12px", // text-xs
      backgroundColor: "#000819",
      padding: "4px 12px", // py-1 px-3
    },
  },

  // Color System
  colors: {
    text: {
      primary: "#ffffff",
      secondary: "rgba(255, 255, 255, 0.75)",
    },
    accents: {
      blue: "#a2bbff",
      cyan: "#00e2f2", 
      pink: "#ff3eab",
      lightBlue: "#95d1ff",
      purple: "#786aba",
      gradientBlue: "#5e85e3",
      darkBlue: "#000819",
    },
    gradients: {
      feature1: { from: "#786aba", to: "#5e85e3" },
      feature2: { from: "#5e85e3", to: "#00e2f2" }, 
      feature3: { from: "#dd2ec6", to: "#5e00da" },
      alert: { from: "#786aba", to: "#a2bbff" },
    },
  },

  // Spacing System
  spacing: {
    xs: "4px",
    sm: "8px", 
    md: "12px",
    lg: "16px",
    xl: "24px",
    xxl: "32px",
  },

  // Chart Dimensions
  chart: {
    width: "100%",
    height: "64px", // h-16
    viewBox: "0 0 200 60",
    strokeWidth: "2",
  },

  // Z-Index System
  zIndex: {
    background: 0,
    border: 5,
    content: 10,
    chart: 10,
    special: 10,
  },

  // Animation & Effects
  effects: {
    transition: "all 0.3s ease",
    blur: "36.5px", // from SVG filter
    opacity: {
      border: 0.15,
      fill: 0.8,
      gradient: 0.4,
      dark: 0.53,
      radial: 0.25,
    },
  },
};

// Helper functions for token usage
export const getGradient = (gradientKey) => {
  const [from, to] = cardTokens.colors.gradients[gradientKey];
  return `linear-gradient(135deg, ${from} 0%, ${to} 100%)`;
};

export const getBoxShadow = () => cardTokens.base.boxShadow;

export const getBorderGradient = () => ({
  padding: cardTokens.border.thickness,
  background: cardTokens.border.gradient,
  WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
  WebkitMaskComposite: "xor", 
  maskComposite: cardTokens.border.maskComposite,
});

export const getCircularBorderGradient = () => ({
  position: "relative",
  borderRadius: "50%",
  padding: cardTokens.border.thickness,
  WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
  WebkitMaskComposite: "xor", 
});