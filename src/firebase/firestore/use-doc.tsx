// src/firebase/firestore/use-doc.tsx
'use client';

import { useEffect, useMemo, useState } from 'react';
import { doc, onSnapshot, type DocumentReference } from 'firebase/firestore';
import { useFirestore } from '@/firebase';

type DocState<T> = {
  data: T | null;
  loading: boolean;
  error: Error | null;
};

// This is a helper function to create a memoized query.
// This is useful for preventing infinite loops when using the useCollection hook.
export function useMemoFirebase<T>(
  callback: () => T,
  deps: React.DependencyList,
) {
  return useMemo(callback, deps);
}

export function useDoc<T>(path: string | null) {
  const firestore = useFirestore();
  const [state, setState] = useState<DocState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  const memoizedRef = useMemoFirebase(() => {
    if (!firestore || !path) {
      return null;
    }
    return doc(firestore, path) as DocumentReference<T>;
  }, [firestore, path]);

  useEffect(() => {
    if (!memoizedRef) {
      if (!path) {
        setState({ data: null, loading: false, error: null });
      }
      return;
    }

    const unsubscribe = onSnapshot(
      memoizedRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const data = { id: snapshot.id, ...snapshot.data() } as T;
          setState({ data, loading: false, error: null });
        } else {
          setState({ data: null, loading: false, error: null });
        }
      },
      (error) => {
        console.error(error);
        setState({ data: null, loading: false, error });
      },
    );

    return () => unsubscribe();
  }, [memoizedRef]);

  return state;
}
