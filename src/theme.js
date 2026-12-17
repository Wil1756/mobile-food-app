export const colors = {
  canvas: '#ffffff',
  surface: '#ffffff',
  surfaceMuted: '#f7f7f7',
  ink: '#191919',
  soft: '#5f5f5f',
  muted: '#8f8f8f',
  line: '#ebebeb',
  accent: '#eb1700',
  accentDark: '#c81400',
  accentSoft: '#fff1ef',
  star: '#ffb800',
  success: '#00875a',
  overlay: 'rgba(0, 0, 0, 0.42)',
};

export const priceLabels = {
  $: 'Budget friendly',
  $$: 'Mid range',
  $$$: 'Treat yourself',
};

export const formatUGX = (amount) => `UGX ${Number(amount).toLocaleString('en-UG')}`;
