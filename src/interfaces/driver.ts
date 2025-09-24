export interface Driver {
  id: number;
  name: string;
  unavailableDates?: string[]; // ISO date strings
}
