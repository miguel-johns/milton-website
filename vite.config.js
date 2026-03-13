import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // IMPORTANT: Change '/milton-site/' to match your GitHub repo name.
  // If your repo is https://github.com/username/my-repo, use '/my-repo/'
  // If deploying to username.github.io (root), use '/'
  base: '/milton-site/',
})
