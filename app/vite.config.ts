import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const rabbitmqUrl = env.RABBITMQ_URL ?? 'http://localhost:15672'

  return {
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
        '@components': path.resolve(__dirname, './src/components'),
        '@hooks': path.resolve(__dirname, './src/hooks'),
        '@pages': path.resolve(__dirname, './src/pages'),
        '@services': path.resolve(__dirname, './src/services'),
        '@types': path.resolve(__dirname, './src/types'),
        '@theme': path.resolve(__dirname, './src/theme'),
        '@router': path.resolve(__dirname, './src/router'),
        '@auth': path.resolve(__dirname, './src/auth'),
      },
    },
    server: {
      proxy: {
        '/api': {
          target: rabbitmqUrl,
          changeOrigin: true,
          secure: false,
        },
      },
    },
  }
})
