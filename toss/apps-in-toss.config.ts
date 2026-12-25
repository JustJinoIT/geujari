import { defineConfig } from '@apps-in-toss/web-framework/config';

export default defineConfig({
  appName: 'geujari',
  brand: { primaryColor: '#2a5bd7' },
  permissions: [],
  navigationBar: { withBackButton: true, withHomeButton: false, withTitle: true, theme: 'light' },
  webView: { bounces: false, allowsBackForwardNavigationGestures: false },
  webBundleDir: 'dist',
});
