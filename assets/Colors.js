const primary = '#6366f1';

export const Colors = {
  light: {
    PRIMARY: primary,
    SECONDARY: '#f8fafc', // Screen background
    SURFACE: '#ffffff',    // Card background
    SURFACE_LIGHT: '#f1f5f9', // Input backgrounds
    TEXT_PRIMARY: '#0f172a',
    TEXT_MUTED: '#64748b',
    BORDER: '#e2e8f0',
    SUCCESS: '#22c55e',
    DANGER: '#dc2626',
  },
  dark: {
    PRIMARY: primary,
    SECONDARY: '#0b1220', // Screen background
    SURFACE: '#121a2b',    // Card background
    SURFACE_LIGHT: '#1e293b', // Input backgrounds
    TEXT_PRIMARY: '#f8fafc',
    TEXT_MUTED: '#94a3b8',
    BORDER: '#273449',
    SUCCESS: '#22c55e',
    DANGER: '#dc2626',
  },
  // Legacy support (defaults to dark for now to prevent immediate breakage)
  PRIMARY: primary,
  SECONDARY: '#0b1220',
  SURFACE: '#121a2b',
  SURFACE_LIGHT: '#1e293b',
  TEXT_PRIMARY: '#f8fafc',
  TEXT_MUTED: '#94a3b8',
  SUCCESS: '#22c55e',
  DANGER: '#dc2626',
  BORDER: '#273449',
};
