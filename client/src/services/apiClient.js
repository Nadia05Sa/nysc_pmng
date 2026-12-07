const configuredBase = import.meta.env.VITE_API_BASE_URL;
const BASE_URL = configuredBase === undefined || configuredBase === null
  ? 'http://localhost:8089'
  : configuredBase;
const API_BASE = `${BASE_URL}/api/v1`;

export const apiClient = async (endpoint, options = {}) => {
  const url = `${API_BASE}${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const token = localStorage.getItem('token');
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  let data;
  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    data = await response.json();
  } else {
    data = await response.text();
  }

  if (!response.ok) {
    const message = (data && data.message) || `Error ${response.status}`;
    const error = new Error(message);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data && data.data !== undefined ? data.data : data;
};

export const get = (endpoint, options = {}) =>
  apiClient(endpoint, { ...options, method: 'GET' });

export const post = (endpoint, body, options = {}) =>
  apiClient(endpoint, {
    ...options,
    method: 'POST',
    body: JSON.stringify(body),
  });

export const put = (endpoint, body, options = {}) =>
  apiClient(endpoint, {
    ...options,
    method: 'PUT',
    body: JSON.stringify(body),
  });

export const patch = (endpoint, body, options = {}) =>
  apiClient(endpoint, {
    ...options,
    method: 'PATCH',
    body: JSON.stringify(body),
  });

export const del = (endpoint, options = {}) =>
  apiClient(endpoint, { ...options, method: 'DELETE' });

apiClient.get = get;
apiClient.post = post;
apiClient.put = put;
apiClient.patch = patch;
apiClient.delete = del;

export default { get, post, put, patch, delete: del };
