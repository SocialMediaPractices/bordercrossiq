export interface CrossingReport {
  crossingId: string;
  crossingName: string;
  direction: "northbound" | "southbound";
  travelMode: "vehicle" | "pedestrian";
  waitMinutes: number;
  notes?: string;
}

export interface BorderCrossing {
  id: string;
  name: string;
  city: string;
  state: string;
  country: "US" | "MX";
}

export const BORDER_CROSSINGS: BorderCrossing[] = [
  { id: "san-ysidro", name: "San Ysidro", city: "San Diego", state: "CA", country: "US" },
  { id: "otay-mesa", name: "Otay Mesa", city: "San Diego", state: "CA", country: "US" },
  { id: "calexico-west", name: "Calexico West", city: "Calexico", state: "CA", country: "US" },
  { id: "calexico-east", name: "Calexico East", city: "Calexico", state: "CA", country: "US" },
  { id: "nogales-mariposa", name: "Nogales-Mariposa", city: "Nogales", state: "AZ", country: "US" },
  { id: "nogales-deconcini", name: "Nogales-DeConcini", city: "Nogales", state: "AZ", country: "US" },
  { id: "el-paso-bridge", name: "Bridge of the Americas", city: "El Paso", state: "TX", country: "US" },
  { id: "el-paso-stanton", name: "Stanton Street Bridge", city: "El Paso", state: "TX", country: "US" },
  { id: "laredo-1", name: "Gateway to the Americas", city: "Laredo", state: "TX", country: "US" },
  { id: "laredo-2", name: "Juarez-Lincoln Bridge", city: "Laredo", state: "TX", country: "US" },
  { id: "brownsville", name: "Gateway International", city: "Brownsville", state: "TX", country: "US" },
  { id: "mcallen-hidalgo", name: "McAllen-Hidalgo", city: "McAllen", state: "TX", country: "US" },
];

export const WAIT_TIME_OPTIONS = [
  { label: "15m", minutes: 15 },
  { label: "30m", minutes: 30 },
  { label: "45m", minutes: 45 },
  { label: "1h", minutes: 60 },
  { label: "1.5h", minutes: 90 },
  { label: "2h", minutes: 120 },
  { label: "2.5h", minutes: 150 },
  { label: "3h", minutes: 180 },
];
