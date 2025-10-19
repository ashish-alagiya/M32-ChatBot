import axios, { AxiosResponse } from 'axios';
import { CURRENT_API_URL } from '../config/api';

interface LastMessage {
  text: string;
  isUserMessage: boolean;
  timestamp: string;
}

interface ChatSession {
  sessionId: string;
  title: string;
  messageCount: number;
  lastMessage?: LastMessage | null;
  createdAt: string;
  updatedAt: string;
  isActive?: boolean;
}

interface SessionsResponse {
  success: boolean;
  message: string;
  data: {
    totalSessions: number;
    sessions: ChatSession[];
  };
}

class SessionService {
  private baseURL: string;

  constructor(baseURL: string = CURRENT_API_URL) {
    this.baseURL = baseURL;
  }

  async getSessions(token: string): Promise<SessionsResponse> {
    try {
      const response: AxiosResponse<SessionsResponse> = await axios.get(
        `${this.baseURL}/chat/sessions`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        }
      );
      const transformedData: SessionsResponse = {
        success: response.data.success,
        message: response.data.message,
        data: {
          totalSessions: response.data.data.totalSessions,
          sessions: response.data.data.sessions.map(session => ({
            ...session,
            isActive: false,
          }))
        }
      };
      
      return transformedData;
    } catch (error: any) {
      console.error('Session fetch error:', error);
      
      if (error.response) {
        throw new Error(error.response.data.message || `Sessions fetch failed with status: ${error.response.status}`);
      }
      
      return {
        success: false,
        message: 'Failed to fetch sessions',
        data: {
          totalSessions: 0,
          sessions: [],
        },
      };
    }
  }


  formatDate(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else if (diffInHours < 48) {
      return 'Yesterday';
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d ago`;
    }
  }

  generateSessionTitle(messages: string[]): string {
    if (messages.length === 0) return 'New Chat';
    
    const firstMessage = messages[0].toLowerCase();
    
    if (firstMessage.includes('flight') || firstMessage.includes('book')) {
      return 'Flight Booking';
    } else if (firstMessage.includes('hotel') || firstMessage.includes('accommodation')) {
      return 'Hotel Search';
    } else if (firstMessage.includes('travel') || firstMessage.includes('trip')) {
      return 'Travel Planning';
    } else if (firstMessage.includes('help') || firstMessage.includes('support')) {
      return 'Support Chat';
    } else {
      return 'General Chat';
    }
  }
}

export const sessionService = new SessionService();
export default sessionService;
export type { ChatSession, SessionsResponse };