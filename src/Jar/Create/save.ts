import {db} from '@/firebase';
import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  runTransaction,
  serverTimestamp,
} from 'firebase/firestore';

export type SaveResult = 'saved' | 'taken' | 'failed';

export const save = async (args: {
  jarName: string;
  users: string[];
}): Promise<SaveResult> => {
  const jarRef = doc(db, 'jars', args.jarName);
  const usersRef = collection(jarRef, 'users');

  try {
    // Older jars might only have sub collections, without a jar document
    const existingUsers = await getDocs(query(usersRef, limit(1)));

    if (!existingUsers.empty) {
      return 'taken';
    }

    return await runTransaction(db, async (transaction) => {
      const existingJar = await transaction.get(jarRef);

      if (existingJar.exists()) {
        return 'taken';
      }

      transaction.set(jarRef, {created: serverTimestamp()});

      args.users.forEach((name) => {
        transaction.set(doc(usersRef), {name});
      });

      return 'saved';
    });
  } catch (error) {
    console.error('❌ I fucked up create', error);

    return 'failed';
  }
};
