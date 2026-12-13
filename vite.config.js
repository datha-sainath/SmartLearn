import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { curriculumIndex } from './scripts/course-index.js'

export default defineConfig({ plugins: [react(), curriculumIndex()] })
