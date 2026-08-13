const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? "";
const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? "";
const appId = process.env.NEXT_PUBLIC_FIREBASE_APP_ID ?? "";

export const isDemoMode = !apiKey || !projectId || !appId;
