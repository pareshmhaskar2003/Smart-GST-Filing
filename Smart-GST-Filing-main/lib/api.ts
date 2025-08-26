import axios from 'axios';

// Backend API base URL
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds timeout
});

// Add request interceptor for logging
apiClient.interceptors.request.use(
  (config) => {
    console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ API Request Error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for logging
apiClient.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('❌ API Response Error:', error.response?.status, error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Client-related types
export interface Client {
  id?: number;
  name: string;
  gstin: string;
  phoneNumber: string;
  email?: string;
  clientType: string;
  creditLimit?: number;
  billingAddress?: string;
  shippingAddress?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ClientResponse {
  id: number;
  name: string;
  gstin: string;
  phoneNumber: string;
  email?: string;
  clientType: string;
  creditLimit?: number;
  billingAddress?: string;
  shippingAddress?: string;
  createdAt: string;
  updatedAt: string;
}

// Client API functions
export const clientsApi = {
  // Get all clients
  getAll: async (): Promise<ClientResponse[]> => {
    const response = await apiClient.get('/clients');
    return response.data;
  },

  // Get client by ID
  getById: async (id: number): Promise<ClientResponse> => {
    const response = await apiClient.get(`/clients/id/${id}`);
    return response.data;
  },

  // Get client by GSTIN
  getByGstin: async (gstin: string): Promise<ClientResponse> => {
    const response = await apiClient.get(`/clients/${gstin}`);
    return response.data;
  },

  // Get client by phone number
  getByPhoneNumber: async (phoneNumber: string): Promise<ClientResponse> => {
    const response = await apiClient.get(`/clients/search/phone/${phoneNumber}`);
    return response.data;
  },

  // Create new client
  create: async (clientData: Omit<Client, 'id' | 'createdAt' | 'updatedAt'>): Promise<ClientResponse> => {
    const response = await apiClient.post('/clients', clientData);
    return response.data;
  },

  // Update client by ID
  updateById: async (id: number, clientData: Partial<Client>): Promise<ClientResponse> => {
    const response = await apiClient.patch(`/clients/id/${id}`, clientData);
    return response.data;
  },

  // Update client by GSTIN
  updateByGstin: async (gstin: string, clientData: Partial<Client>): Promise<ClientResponse> => {
    const response = await apiClient.patch(`/clients/${gstin}`, clientData);
    return response.data;
  },

  // Delete client by ID
  deleteById: async (id: number): Promise<{ message: string }> => {
    const response = await apiClient.delete(`/clients/id/${id}`);
    return response.data;
  },

  // Delete client by GSTIN
  deleteByGstin: async (gstin: string): Promise<{ message: string }> => {
    const response = await apiClient.delete(`/clients/${gstin}`);
    return response.data;
  },

  // Filter clients by GST type
  getByGstType: async (gstType: string): Promise<ClientResponse[]> => {
    const response = await apiClient.get(`/clients?gstType=${gstType}`);
    return response.data;
  },
};

// Generic API helper functions
export const apiHelpers = {
  // Handle API errors
  handleError: (error: any) => {
    if (axios.isAxiosError(error)) {
      if (error.response) {
        // Server responded with error status
        const message = error.response.data?.message || error.response.statusText || 'Server error';
        throw new Error(`API Error (${error.response.status}): ${message}`);
      } else if (error.request) {
        // Request was made but no response received
        throw new Error('Network error: Unable to connect to server');
      } else {
        // Something else happened
        throw new Error(`Request error: ${error.message}`);
      }
    } else {
      // Non-axios error
      throw new Error(`Unexpected error: ${error.message || 'Unknown error'}`);
    }
  },

  // Check if backend is healthy
  healthCheck: async (): Promise<boolean> => {
    try {
      const response = await apiClient.get('/health');
      return response.status === 200;
    } catch (error) {
      console.warn('Backend health check failed:', error);
      return false;
    }
  },
};

export default apiClient;
