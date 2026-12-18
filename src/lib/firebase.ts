import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import {
  doc,
  getDocFromServer,
  getFirestore,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes('the client is offline')
    ) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

if (typeof window !== 'undefined') {
  void testConnection();
}

export interface NewAppointmentInput {
  patientName: string;
  phone: string;
  preferredDate: string;
  message: string;
  language: 'bn' | 'en';
}

function generateAppointmentId(): string {
  const stamp = Date.now().toString(36);
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 10)
      : Math.random().toString(36).slice(2, 12);
  return `apt_${stamp}_${rand}`;
}

const PHONE_BLUEPRINT_REGEX = /^\+?[0-9\s()\-]{10,20}$/;
const DATE_BLUEPRINT_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export async function saveAppointmentInquiry(
  input: NewAppointmentInput
): Promise<string> {
  const patientName = input.patientName.trim().slice(0, 120);
  const phone = input.phone.trim().slice(0, 20);
  const preferredDate = input.preferredDate.trim();
  const message = input.message.trim().slice(0, 2000);
  const language: 'bn' | 'en' = input.language === 'en' ? 'en' : 'bn';

  if (
    patientName.length < 2 ||
    !PHONE_BLUEPRINT_REGEX.test(phone) ||
    !DATE_BLUEPRINT_REGEX.test(preferredDate) ||
    message.length < 5
  ) {
    throw new Error('Invalid appointment inquiry fields.');
  }

  const appointmentId = generateAppointmentId();
  const collectionPath = 'appointments';

  try {
    await setDoc(doc(db, collectionPath, appointmentId), {
      id: appointmentId,
      patientName,
      phone,
      preferredDate,
      message,
      language,
      status: 'pending',
      emailStatus: 'queued',
      createdAt: serverTimestamp(),
    });
    return appointmentId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, collectionPath);
  }
}
