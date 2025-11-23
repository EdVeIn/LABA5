import { useContext, useMemo } from 'react';
import { AuthContext } from '../AuthProvider';

export function useLoginState() {
  const { isAuthenticated } = useContext(AuthContext);
  return useMemo(() => Boolean(isAuthenticated), [isAuthenticated]);
}