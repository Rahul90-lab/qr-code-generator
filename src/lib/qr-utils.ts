// Utility functions for QR code generation

export interface QRPreset {
  name: string;
  description: string;
  bgColor: string;
  fgColor: string;
  level: 'L' | 'M' | 'Q' | 'H';
}

export const QR_PRESETS: QRPreset[] = [
  {
    name: 'Classic',
    description: 'Traditional black and white',
    bgColor: '#ffffff',
    fgColor: '#000000',
    level: 'H',
  },
  {
    name: 'Elegant',
    description: 'Dark navy and white',
    bgColor: '#ffffff',
    fgColor: '#1e293b',
    level: 'H',
  },
  {
    name: 'Ocean',
    description: 'Blue theme',
    bgColor: '#e0f2fe',
    fgColor: '#0369a1',
    level: 'H',
  },
  {
    name: 'Forest',
    description: 'Green theme',
    bgColor: '#f0fdf4',
    fgColor: '#15803d',
    level: 'H',
  },
  {
    name: 'Sunset',
    description: 'Warm orange tones',
    bgColor: '#fef7f0',
    fgColor: '#ea580c',
    level: 'H',
  },
  {
    name: 'Midnight',
    description: 'Dark background with white code',
    bgColor: '#1a1a1a',
    fgColor: '#ffffff',
    level: 'H',
  },
  {
    name: 'Purple Dream',
    description: 'Purple and lavender',
    bgColor: '#faf5ff',
    fgColor: '#6d28d9',
    level: 'H',
  },
  {
    name: 'Rose Gold',
    description: 'Warm rose tones',
    bgColor: '#fef2f2',
    fgColor: '#be123c',
    level: 'H',
  },
];

export const generateQRFileName = (url: string, format: 'png' | 'jpg'): string => {
  const sanitized = url.replace(/[^a-z0-9]/gi, '_').slice(0, 30);
  return `qr-${sanitized}-${Date.now()}.${format}`;
};

export const isValidUrl = (url: string): boolean => {
  try {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      new URL(url);
      return true;
    }
    return true; // Allow any text
  } catch {
    return false;
  }
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
};

export const getContrastColor = (hexColor: string): string => {
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? '#000000' : '#ffffff';
};
