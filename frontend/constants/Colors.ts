const tintColorLight = '#1B5E20';
const tintColorDark = '#76B900';

export default {
  light: {
    text: '#000',
    background: '#F2F2F7', // iOS system gray 6
    tint: tintColorLight,
    tabIconDefault: '#ccc',
    tabIconSelected: tintColorLight,
    primary: '#1B5E20', // Dark Green (Header)
    secondary: '#76B900', // Lime Green (Accents)
    card: '#FFFFFF',
    border: '#E5E5EA',
    notification: '#FF3B30',
  },
  dark: {
    text: '#fff',
    background: '#000',
    tint: tintColorDark,
    tabIconDefault: '#ccc',
    tabIconSelected: tintColorDark,
    primary: '#4CAF50',
    secondary: '#76B900',
    card: '#1C1C1E',
    border: '#38383A',
    notification: '#FF453A',
  },
};
