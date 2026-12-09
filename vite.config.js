import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        augo: resolve(__dirname, 'portfolio/augo.html'),
        fora: resolve(__dirname, 'portfolio/fora.html'),
        heat: resolve(__dirname, 'portfolio/heat.html'),
        sasha: resolve(__dirname, 'portfolio/sasha.html'),
        starsaw: resolve(__dirname, 'portfolio/starsaw.html'),
        turnup: resolve(__dirname, 'portfolio/turnup.html'),
        zosma: resolve(__dirname, 'portfolio/zosma.html'),
      },
    },
  },
})