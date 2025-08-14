export interface Theme {
  name: string;
  colors: {
    background: string;
    foreground: string;
    muted: string;
    mutedForeground: string;
    border: string;
    accent: string;
    accentForeground: string;
    selection: string;
    comment: string;
    keyword: string;
    string: string;
    function: string;
    variable: string;
    error: string;
    warning: string;
    info: string;
    success: string;
  };
}

export const themes: Record<string, Theme> = {
  tokyoNight: {
    name: 'Tokyo Night',
    colors: {
      background: '#1a1b26',
      foreground: '#c0caf5',
      muted: '#414868',
      mutedForeground: '#565f89',
      border: '#29384e',
      accent: '#7aa2f7',
      accentForeground: '#1a1b26',
      selection: '#283457',
      comment: '#565f89',
      keyword: '#bb9af7',
      string: '#9ece6a',
      function: '#7aa2f7',
      variable: '#f7768e',
      error: '#f7768e',
      warning: '#e0af68',
      info: '#0db9d7',
      success: '#9ece6a',
    },
  },
  gruvbox: {
    name: 'Gruvbox Dark',
    colors: {
      background: '#282828',
      foreground: '#ebdbb2',
      muted: '#504945',
      mutedForeground: '#928374',
      border: '#3c3836',
      accent: '#fe8019',
      accentForeground: '#282828',
      selection: '#504945',
      comment: '#928374',
      keyword: '#fb4934',
      string: '#b8bb26',
      function: '#fabd2f',
      variable: '#83a598',
      error: '#fb4934',
      warning: '#fabd2f',
      info: '#8ec07c',
      success: '#b8bb26',
    },
  },
  terminal: {
    name: 'Terminal Green',
    colors: {
      background: '#0c0c0c',
      foreground: '#00ff00',
      muted: '#003300',
      mutedForeground: '#00aa00',
      border: '#004400',
      accent: '#00ff00',
      accentForeground: '#0c0c0c',
      selection: '#004400',
      comment: '#00aa00',
      keyword: '#00ff00',
      string: '#00ff00',
      function: '#00ff00',
      variable: '#00ff00',
      error: '#ff0000',
      warning: '#ffff00',
      info: '#00ffff',
      success: '#00ff00',
    },
  },
};

export const applyTheme = (theme: Theme) => {
  const root = document.documentElement;
  Object.entries(theme.colors).forEach(([key, value]) => {
    const cssKey = key.replace(/([A-Z])/g, '-$1').toLowerCase();
    root.style.setProperty(`--color-${cssKey}`, value);
  });
};