import { http } from "./http";
    
export type Paginated<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

export type reservations = {
  id: number;
  show: number;
  movie_title?: string;
  customer_name: string;
  seats: number;
  status: string;
  created_at?: string;
};

export async function listreservationssPublicApi() {
  const { data } = await http.get<Paginated<reservations>>("/api/reservations/");
  return data; // { ... , results: [] }
}

export async function listreservationssAdminApi() {
  const { data } = await http.get<Paginated<reservations>>("/api/reservations/");
  return data;
}

export async function createreservationsApi(payload: Omit<reservations, "id">) {
  const { data } = await http.post<reservations>("/api/reservations/", payload);
  return data;
}

export async function updatereservationsApi(id: number, payload: Partial<reservations>) {
  const { data } = await http.put<reservations>(`/api/reservations/${id}/`, payload);
  return data;
}

export async function deletereservationsApi(id: number) {
  await http.delete(`/api/reservations/${id}/`);
}