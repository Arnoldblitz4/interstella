import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.kimuli.interstella',
  appName: 'INTERSTELLA',
  webDir: 'dist',
  bundledWebRuntime: false,
  android: {
    backgroundColor: '#050914'
  }
};

export default config;
