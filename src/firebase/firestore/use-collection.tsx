// src/firebase/firestore/use-collection.tsx
'use client';

import {
  onSnapshot,
  collection,
  query,
  where,
  type Query,
  type DocumentData,
  type CollectionReference,
  type WhereFilterOp,
} from 'firebase/firestore';
import { useEffect, useState, useMemo } from 'react';
import { useFirestore } from '@/firebase';

type CollectionState<T> = {
  data: T[];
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

export function useCollection<T>(
  path: string | null,
  options?: {
    where?: [string, WhereFilterOp, any];
  },
) {
  const firestore = useFirestore();
  const [state, setState] = useState<CollectionState<T>>({
    data: [],
    loading: true,
    error: null,
  });

  const memoizedQuery = useMemoFirebase(() => {
    if (!firestore || !path) {
      return null;
    }

    let q: Query | CollectionReference = collection(firestore, path);
    if (options?.where) {
      q = query(q, where(...options.where));
    }
    return q;
  }, [firestore, path, JSON.stringify(options?.where)]);

  useEffect(() => {
    if (!memoizedQuery) {
      // If there is no path, we don't need to do anything.
      // We can just return the default state.
      if (!path) {
        setState({ data: [], loading: false, error: null });
      }
      return;
    }

    const unsubscribe = onSnapshot(
      memoizedQuery,
      (snapshot) => {
        const data = snapshot.docs.map(
          (doc) =>
            ({
              id: doc.id,
              ...doc.data(),
            } as T),
        );
        setState({ data, loading: false, error: null });
      },
      (error) => {
        console.error(error);
        setState({ data: [], loading: false, error });
      },
    );

    return () => unsubscribe();
  }, [memoizedQuery]);

  return state;
}
