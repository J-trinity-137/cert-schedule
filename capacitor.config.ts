import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'kr.fruitsbasket.certschedule',
  appName: '국가자격증 시험일정 · 원서접수 알리미',
  webDir: 'dist',
  android: {
    allowMixedContent: false,
  },
};

export default config;
