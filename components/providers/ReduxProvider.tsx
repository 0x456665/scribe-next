'use client';

import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from '@/store';
import { useEffect } from 'react';
import { useAppDispatch } from '@/store/hooks';
import { validateToken } from '@/store/slices/authSlice';

function ReduxInitializer({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Validate token on app initialization
    dispatch(validateToken());
  }, [dispatch]);

  return <>{children}</>;
}

export default function ReduxProvider({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ReduxInitializer>{children}</ReduxInitializer>
      </PersistGate>
    </Provider>
  );
}
