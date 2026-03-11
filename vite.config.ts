import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import wasm from 'vite-plugin-wasm';
import topLevelAwait from 'vite-plugin-top-level-await'; // 추가 설치 필요

export default defineConfig({
  plugins: [
    react(),
    wasm(),
    topLevelAwait() // WASM 로딩 시 필요한 문법 지원
  ],
  optimizeDeps: {
    // Vite가 canvas-core를 미리 캐싱하면서 경로를 꼬이게 하는 것을 방지
    exclude: ['canvas-core']
  }
});