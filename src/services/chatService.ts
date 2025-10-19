
import axios, { AxiosResponse } from 'axios';
import { CURRENT_API_URL, API_KEY } from '../config/api';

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

interface ChatResponse {
  success: boolean;
  message: string;
  data?: {
    response: string;
    sessionId?: string;
    flightData?: {
      flights?: Flight[];
      googleFlightsUrl?: string;
    };
    redirectUrl?: string;
  };
}

class ChatService {
  private baseURL: string;
  private apiKey: string;

  constructor(baseURL: string = CURRENT_API_URL, apiKey: string = API_KEY) {
    this.baseURL = baseURL;
    this.apiKey = apiKey;
  }

  async sendMessage(message: string, token: string, sessionId?: string): Promise<{ response: string; sessionId?: string; flights?: Flight[]; redirectUrl?: string }> {
    try {
      console.log('Chat: Sending message to AI:', message, token);
      
      const response: AxiosResponse<ChatResponse> = await axios.post(
        `${this.baseURL}/chat/generate`,
        {
          prompt: message,
          sessionId: sessionId || '',
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        }
      );

      console.log('Chat: Response status:', response.status);
      console.log('Chat: Success data:', response.data);
      
      return {
        response: response.data.data?.response || response.data.message || 'Sorry, I could not process your message.',
        sessionId: response.data.data?.sessionId,
        flights: response.data.data?.flightData?.flights,
        redirectUrl: response.data.data?.flightData?.googleFlightsUrl
      };
    } catch (error: any) {
      console.error('Chat error:', error);
      
      if (error.response) {
        console.log('Chat: Error response:', error.response.data);
        throw new Error(error.response.data.message || `Chat failed with status: ${error.response.status}`);
      }
      
      // Return mock responses for demo purposes
      const mockFlights = this.getMockFlights(message);
      return {
        response: this.getMockResponse(message),
        sessionId: sessionId,
        flights: mockFlights
      };
    }
  }

  private getMockResponse(message: string): string {
    const responses = [
      "Hello! I'm your AI assistant. How can I help you today?",
      "That's an interesting question! Let me think about that...",
      "I understand what you're asking. Here's what I think...",
      "Great question! Based on my knowledge, I would suggest...",
      "I'm here to help! Could you provide more details about that?",
      "That's a common concern. Here are some things to consider...",
      "I appreciate you sharing that with me. Let me help you with...",
      "Interesting! I've heard similar questions before. Here's my take...",
      "I'm not sure I fully understand. Could you rephrase that?",
      "Thanks for reaching out! I'm happy to assist you with that.",
    ];

    // Simple keyword-based responses with markdown formatting
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return "Hello! 👋 I'm your AI assistant. How can I help you today?";
    }
    
    if (lowerMessage.includes('help')) {
      return "I'm here to help! You can ask me about:\n\n• **Flight bookings** ✈️\n• *Travel tips* 🧳\n• `General questions` 💬\n\nWhat would you like to know?";
    }
    
    if (lowerMessage.includes('flight') || lowerMessage.includes('book')) {
      return "I can help you with **flight bookings**! Here's what I need:\n\n• **Departure city** 🛫\n• **Destination city** 🛬\n• **Travel dates** 📅\n\nFor example: *\"I want to fly from Mumbai to Goa on 25th October\"*";
    }
    
    if (lowerMessage.includes('mumbai') && lowerMessage.includes('goa')) {
      return "Great! I found some flights from Mumbai to Goa. Here are the available options:";
    }
    
    if (lowerMessage.includes('weather')) {
      return "I don't have access to real-time weather data, but I can help you with:\n\n• **Travel planning** 🗺️\n• **Flight bookings** ✈️\n• **Hotel recommendations** 🏨\n\nCheck weather at [Weather.com](https://weather.com) for current conditions!";
    }
    
    if (lowerMessage.includes('thank')) {
      return "You're welcome! 😊 Is there anything else I can help you with?";
    }
    
    if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye')) {
      return "Goodbye! 👋 Have a great day and **safe travels**!";
    }
    
    if (lowerMessage.includes('markdown') || lowerMessage.includes('format')) {
      return "I support **markdown formatting**! Here are some examples:\n\n• **Bold text**\n• *Italic text*\n• `Code snippets`\n• [Links](https://example.com)\n\nTry asking me something and I'll format my response nicely!";
    }
    
    return responses[Math.floor(Math.random() * responses.length)];
  }

  private getMockFlights(message: string): Flight[] | undefined {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('mumbai') && lowerMessage.includes('goa')) {
      return [
        {
          id: 'flight1',
          airline: 'Air India',
          flightNumber: 'AI101',
          departure: {
            airport: 'BOM',
            city: 'Mumbai',
            time: '08:00',
            date: '2025-10-25'
          },
          arrival: {
            airport: 'GOI',
            city: 'Goa',
            time: '09:30',
            date: '2025-10-25'
          },
          duration: '90',
          price: {
            amount: 4500,
            currency: 'INR'
          },
          stops: 0,
          aircraft: 'Boeing 737',
          googleFlightsUrl: 'https://www.google.com/flights/search?q=flights+from+mumbai+to+goa+on+2025-10-25'
        },
        {
          id: 'flight2',
          airline: 'IndiGo',
          flightNumber: '6E123',
          departure: {
            airport: 'BOM',
            city: 'Mumbai',
            time: '14:30',
            date: '2025-10-25'
          },
          arrival: {
            airport: 'GOI',
            city: 'Goa',
            time: '16:00',
            date: '2025-10-25'
          },
          duration: '135',
          price: {
            amount: 3800,
            currency: 'INR'
          },
          stops: 0,
          aircraft: 'Airbus A320',
          googleFlightsUrl: 'https://www.google.com/flights/search?q=flights+from+mumbai+to+goa+on+2025-10-25+indigo'
        },
        {
          id: 'flight3',
          airline: 'SpiceJet',
          flightNumber: 'SG456',
          departure: {
            airport: 'BOM',
            city: 'Mumbai',
            time: '19:45',
            date: '2025-10-25'
          },
          arrival: {
            airport: 'GOI',
            city: 'Goa',
            time: '21:15',
            date: '2025-10-25'
          },
          duration: '45',
          price: {
            amount: 4200,
            currency: 'INR'
          },
          stops: 0,
          aircraft: 'Boeing 737',
          googleFlightsUrl: 'https://www.google.com/flights/search?q=flights+from+mumbai+to+goa+on+2025-10-25+spicejet'
        }
      ];
    }
    
    return undefined;
  }

  generateMessageId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }

  formatTimestamp(date: Date = new Date()): string {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
}

export const chatService = new ChatService();
export default chatService;
