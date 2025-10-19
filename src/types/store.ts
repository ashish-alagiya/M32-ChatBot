import { AuthState } from './auth';

export interface RootState {
  auth: AuthState;
}

export type AppDispatch = import('../store').AppDispatch;
