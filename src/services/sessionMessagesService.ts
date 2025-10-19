import axios, { AxiosResponse } from 'axios';
import { CURRENT_API_URL } from '../config/api';

interface Flight {
  id: string;
  airline: string;
  flightNumber: string;
  departure: {
    airport: string;
    city: string;
    time: string;
    date: string;
  };
  arrival: {
    airport: string;
    city: string;
    time: string;
    date: string;
  };
  duration: string;
  price: {
    amount: number;
    currency: string;
  };
  stops: number;
  aircraft: string;
  googleFlightsUrl?: string;
}

interface SessionMessage {
  id: string;
  message: string;
  isUserMessage: boolean;
  createdAt: string;
  updatedAt: string;
  flights?: Flight[];
}

interface SessionMessagesResponse {
  success: boolean;
  message: string;
  data: {
    sessionId: string;
    sessionTitle: string;
    messageCount: number;
    messages: SessionMessage[];
  };
}

class SessionMessagesService {
  private baseURL: string;

  constructor(baseURL: string = CURRENT_API_URL) {
    this.baseURL = baseURL;
  }

  async getSessionMessages(sessionId: string, token: string): Promise<SessionMessagesResponse> {
    try {
      const response: AxiosResponse<SessionMessagesResponse> = await axios.get(
        `${this.baseURL}/chat/session/${sessionId}/messages`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        }
      );

      console.log('SessionMessages: Response status:', response.status);
      console.log('SessionMessages: Raw API response:', JSON.stringify(response.data, null, 2));
      
      return response.data;
    } catch (error: any) {
      console.error('Session messages fetch error:', error);
      
      if (error.response) {
        throw new Error(error.response.data.message || `Session messages fetch failed with status: ${error.response.status}`);
      }
      
      return {
        success: false,
        message: 'Failed to fetch session messages',
        data: {
          sessionId,
          sessionTitle: 'Error',
          messageCount: 0,
          messages: [],
        },
      };
    }
  }

  transformToChatMessages(sessionMessages: SessionMessage[]): Array<{
    id: string;
    message: string;
    isUser: boolean;
    timestamp: string;
    flights?: Flight[];
  }> {
    const sortedMessages = sessionMessages.sort((a, b) => 
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );
    
    return sortedMessages.map(msg => ({
      id: msg.id,
      message: msg.message,
      isUser: msg.isUserMessage,
      timestamp: this.formatTimestamp(msg.createdAt),
      flights: msg.flights,
    }));
  }

  formatTimestamp(timestamp: string): string {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
}

export const sessionMessagesService = new SessionMessagesService();
export default sessionMessagesService;
export type { SessionMessage, SessionMessagesResponse, Flight };
