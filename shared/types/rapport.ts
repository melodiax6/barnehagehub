export interface FylkeRapport {
  fylke_id: number;
  fylke: string;
  antall_barnehager: number;
  antall_ansatte: number;
  antall_barn: number;
  aktive: number;
}

export interface DatakvalitetRapport {
  antall_barnehager: number;
  manglende_email: number;
  ugyldig_email: number;
  utdaterte_opplysninger: number;
  mulige_duplikater: number;
  email_fullstendighet: number | null;
}

export interface AIAnalyse {
  oppsummering: string;
  observasjoner: string[];
  anbefalte_tiltak: string[];
}