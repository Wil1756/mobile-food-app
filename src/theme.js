export const colors = {
  canvas: '#ffffff',
  cream: '#fbf8f2',
  surface: '#ffffff',
  surfaceMuted: '#f6f3ec',
  ink: '#0d0d0d',
  soft: '#565656',
  muted: '#8a8a8a',
  line: '#ece9e1',
  accent: '#0e7b43',
  accentDark: '#0a5c32',
  accentSoft: '#e8f4ed',
  gold: '#e0a100',
  star: '#f5b301',
  success: '#0e7b43',
  overlay: 'rgba(0, 0, 0, 0.42)',
};

export const priceLabels = {
  $: 'Budget friendly',
  $$: 'Mid range',
  $$$: 'Treat yourself',
};

export const formatUGX = (amount) => `UGX ${Number(amount).toLocaleString('en-UG')}`;
