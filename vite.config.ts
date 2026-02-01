import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// הגדרות בסיסיות שעובדות עם React בתוך StackBlitz
export default defineConfig({
  plugins: [react()],
});
