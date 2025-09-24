export interface Route {
  id: number;
  name: string;
  assignedTo: string | null;
  date: string; // ISO format (e.g., '2025-09-22')
}
