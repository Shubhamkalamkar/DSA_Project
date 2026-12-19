import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.algovista.app',
  appName: 'AlgoVista',
  webDir: 'dist/algovista/browser',
  server: {
    androidScheme: 'https',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      launchAutoHide: true,
      backgroundColor: '#080F1F',
      showSpinner: false,
    },
  },
};

export default config;
