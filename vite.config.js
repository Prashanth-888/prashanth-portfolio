import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// If you deploy to GitHub Pages under a repo (not username.github.io),
// set base to '/<your-repo-name>/' — update before deploy.
export default defineConfig({
  plugins: [react()],
  base: '/prashanth-portfolio/',
})
