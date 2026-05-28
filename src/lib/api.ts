// Funciones auxiliares para manejo de API

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export async function fetchApi(endpoint: string, options: RequestInit = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultOptions: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, defaultOptions);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error en fetchApi:', error);
    throw error;
  }
}

// Funciones específicas para autenticación
export const authApi = {
  login: (email: string, password: string) => 
    fetchApi('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
    
  register: (userData: any) => 
    fetchApi('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),
    
  logout: () => 
    fetchApi('/auth/logout', {
      method: 'POST',
    }),
};

// Funciones para servicios
export const servicesApi = {
  getAll: () => fetchApi('/services'),
  getById: (id: string) => fetchApi(`/services/${id}`),
  create: (serviceData: any) => 
    fetchApi('/services', {
      method: 'POST',
      body: JSON.stringify(serviceData),
    }),
  update: (id: string, serviceData: any) => 
    fetchApi(`/services/${id}`, {
      method: 'PUT',
      body: JSON.stringify(serviceData),
    }),
  delete: (id: string) => 
    fetchApi(`/services/${id}`, {
      method: 'DELETE',
    }),
};

// Funciones para turnos
export const appointmentsApi = {
  getAll: () => fetchApi('/appointments'),
  getById: (id: string) => fetchApi(`/appointments/${id}`),
  create: (appointmentData: any) => 
    fetchApi('/appointments', {
      method: 'POST',
      body: JSON.stringify(appointmentData),
    }),
  update: (id: string, appointmentData: any) => 
    fetchApi(`/appointments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(appointmentData),
    }),
  delete: (id: string) => 
    fetchApi(`/appointments/${id}`, {
      method: 'DELETE',
    }),
}; 