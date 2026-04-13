import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// ─────────────────────────────────────────────────────────────────
//  ĐỂ CÀI ĐẶT:
//  1. Vào https://console.firebase.google.com  → "Add project"
//  2. Tạo xong → "Web app" (</>) → lấy firebaseConfig bên dưới
//  3. Trong Firebase console → Build → Firestore Database → "Create database"
//     Chọn "Start in test mode" (cho phép đọc/ghi 30 ngày)
//  4. Điền giá trị vào các trường dưới đây
// ─────────────────────────────────────────────────────────────────
const firebaseConfig = {
  apiKey:            import.meta.env.VITE_FIREBASE_API_KEY            ?? '',
  authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN        ?? '',
  projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID         ?? '',
  storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET     ?? '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? '',
  appId:             import.meta.env.VITE_FIREBASE_APP_ID             ?? '',
};

export const isFirebaseConfigured = Boolean(firebaseConfig.projectId);

const app = isFirebaseConfigured ? initializeApp(firebaseConfig) : null;
export const db = app ? getFirestore(app) : null;
