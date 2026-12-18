import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.algovista.app',
  appName: 'AlgoVista',
  webDir: 'dist/algovista/browser',
  server: {
    androidScheme: 'https',
  },
};

export default config;
