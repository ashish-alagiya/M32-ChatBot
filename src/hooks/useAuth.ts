import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from './redux';
import { 
  loginUser, 
  signupUser, 
  logoutUser, 
  loadStoredAuth, 
  clearError 
} from '../store/slices/authSlice';
import { LoginCredentials, SignupCredentials } from '../types/auth';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);

  const login = useCallback((credentials: LoginCredentials) => {
    return dispatch(loginUser(credentials));
  }, [dispatch]);

  const signup = useCallback((credentials: SignupCredentials) => {
    return dispatch(signupUser(credentials));
  }, [dispatch]);

  const logout = useCallback(() => {
    return dispatch(logoutUser());
  }, [dispatch]);

  const loadAuth = useCallback(() => {
    return dispatch(loadStoredAuth());
  }, [dispatch]);

  const clearAuthError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  return {
    // State
    user: auth.user,
    tokens: auth.tokens,
    isAuthenticated: auth.isAuthenticated,
    isLoading: auth.isLoading,
    error: auth.error,
    
    // Actions
    login,
    signup,
    logout,
    loadAuth,
    clearAuthError,
  };
};
