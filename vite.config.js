import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig(({ command, mode }) => {
  const isLibBuild = mode === 'lib'

  if (isLibBuild) {
    return {
      build: {
        lib: {
          entry: resolve(__dirname, 'lib/main.js'),
          name: 'MyLibrary',
          fileName: 'my-library',
        },
        rollupOptions: {
          external: [],
          output: {
            globals: {},
          },
        },
        emptyOutDir: false,
      },
    }
  }
  return {
    build: {
      emptyOutDir: true,
    },
  }
})
