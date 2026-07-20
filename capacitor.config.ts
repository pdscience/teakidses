import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.teakids.espanol',
  appName: 'TEA Kids Español',
  webDir: 'dist',
  plugins: {
    TextToSpeech: {
      language: 'es-ES'
    }
  }
};

export default config;
