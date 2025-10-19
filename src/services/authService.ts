import axios, { AxiosResponse } from 'axios';
import { LoginCredentials, SignupCredentials, AuthResponse, AuthTokens } from '../types/auth';
import { CURRENT_API_URL, API_KEY } from '../config/api';

class AuthService {
  private baseURL: string;

  constructor(baseURL: string = CURRENT_API_URL) {
    this.baseURL = baseURL;
  }

  /**
   * Login user with email and password
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response: AxiosResponse<AuthResponse> = await axios.post(
        `${this.baseURL}/auth/login`,
        {
          email: credentials.email,
          password: credentials.password,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'X-API-Key': API_KEY,
          },
        }
      );

      return response.data;
    } catch (error: any) {
      console.error('Login error:', error);
      
      // Handle axios error response
      if (error.response) {
        throw new Error(error.response.data.message || `Login failed with status: ${error.response.status}`);
      }
      
      throw error instanceof Error ? error : new Error('Login failed');
    }
  }

  /**
   * Signup new user
   */
  async signup(credentials: SignupCredentials): Promise<AuthResponse> {
    try {
      const response: AxiosResponse<AuthResponse> = await axios.post(
        `${this.baseURL}/auth/register`,
        {
          email: credentials.email,
          username: credentials.username,
          password: credentials.password,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'X-API-Key': API_KEY,
          },
        }
      );

      return response.data;
    } catch (error: any) {
      console.error('Signup error:', error);
      
      if (error.response) {
        throw new Error(error.response.data.message || `Signup failed with status: ${error.response.status}`);
      }
      
      throw error instanceof Error ? error : new Error('Signup failed');
    }
  }

  /**
   * Refresh access token using refresh token
   */
  async refreshToken(refreshToken: string): Promise<AuthTokens> {
    try {
      const response: AxiosResponse<AuthTokens> = await axios.post(
        `${this.baseURL}/auth/refresh`,
        { refreshToken },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      return response.data;
    } catch (error: any) {
      console.error('Token refresh error:', error);
      
      // Handle axios error response
      if (error.response) {
        throw new Error(error.response.data.message || `Token refresh failed with status: ${error.response.status}`);
      }
      
      throw error instanceof Error ? error : new Error('Token refresh failed');
    }
  }

  /**
   * Logout user (invalidate tokens on server)
   */
  async logout(accessToken: string): Promise<void> {
    try {
      await axios.post(
        `${this.baseURL}/auth/logout`,
        {},
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`,
          },
        }
      );
    } catch (error) {
      console.error('Logout error:', error);
      // Don't throw error for logout as it's not critical
    }
  }

  /**
   * Verify if access token is valid
   */
  async verifyToken(accessToken: string): Promise<boolean> {
    try {
      const response = await axios.get(
        `${this.baseURL}/auth/verify`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
          },
        }
      );

      return response.status === 200;
    } catch (error) {
      console.error('Token verification error:', error);
      return false;
    }
  }

  /**
   * Get user profile
   */
  async getUserProfile(accessToken: string) {
    try {
      const response = await axios.get(
        `${this.baseURL}/user/profile`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
          },
        }
      );

      return response.data;
    } catch (error: any) {
      console.error('Get user profile error:', error);
      
      // Handle axios error response
      if (error.response) {
        throw new Error(error.response.data.message || `Failed to get user profile: ${error.response.status}`);
      }
      
      throw error instanceof Error ? error : new Error('Failed to get user profile');
    }
  }
}

export const authService = new AuthService();
export default authService;
