const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

export type ServiceResult = {
  id: string;
  serviceType: string;
  priceNow: number;
  currency: string;
  distanceKm: number;
  mapProvider: string;
  availableSlots: Array<{ date: string; slotsAvailable: number; slots: string[] }>;
  hospital?: {
    id: string;
    name: string;
    address: string;
    phone: string;
    ratings: number;
  };
};

export async function searchServices(
  type: string,
  location: string,
  coords?: { lat: number; lng: number },
  token?: string | null
): Promise<ServiceResult[]> {
  const params = new URLSearchParams({ type, location });
  if (coords) {
    params.set('lat', String(coords.lat));
    params.set('lng', String(coords.lng));
  }
  const response = await fetch(`${apiUrl}/api/services/search?${params}`, {
    next: { revalidate: 20 },
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  });
  if (!response.ok) return [];
  return response.json();
}

export async function getAvailability(serviceId: string) {
  const response = await fetch(`${apiUrl}/api/services/${serviceId}/availability`, { cache: 'no-store' });
  if (!response.ok) return [];
  return response.json();
}

export async function registerOrLogin(email: string, password: string) {
  const response = await fetch(`${apiUrl}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  if (!response.ok) {
    throw new Error('Login failed');
  }
  return response.json();
}
