export interface Kommune {
  id: number;
  navn: string;
}

export interface BarnehageInput {
  navn: string;
  organisasjonsnummer: string;
  kommune_id: number;
  antall_ansatte: number;
  antall_barn: number;
  email: string | null;
  aktiv: boolean;
  medlem_siden: string;
}

export interface Barnehage extends BarnehageInput {
  id: number;
  created_at: string;
  updated_at: string;
  kommuner?: {
    navn: string;
  } | null;
}