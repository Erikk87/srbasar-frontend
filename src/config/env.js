// Adresse der API (Vorgabe in .env.strato, für Dev überschreibt der Workflow sie)
export const getApiUrl = () => (import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/v1').replace(/\/$/, '')
