import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import copilotSdkPlugin from './vite-plugin-copilot-sdk';
import codebuddySdkPlugin from './vite-plugin-codebuddy-sdk';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), copilotSdkPlugin(), codebuddySdkPlugin()],
  build: {
    // WorkBuddy 沙箱的 safe-delete 守卫会拦截 Vite 一次性清空 dist/assets（>50 文件），
    // 导致 `npm run build` / `npm run check` 在构建第一步失败。关闭自动清空；
    // index.html 只引用本次生成的 hash 文件，旧产物残留不影响运行结果。
    emptyOutDir: false,
  },
  server: {
    port: 5173,
    host: true,
    // 保留原有 Cloudflare 同源代理链路：Vite -> Express(3000) -> api.cloudflare.com。
    // Copilot / CodeBuddy SDK 则由 Vite 插件独立提供，不经过 Express。
    proxy: {
      '/api/ai': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
});
