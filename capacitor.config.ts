
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.celestia.devhub',
  appName: 'Celestia Dev Hub',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
