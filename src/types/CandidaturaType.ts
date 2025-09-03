export type CandidaturaType = {
    id?: number;
    nome: string;
    cognome: string;
    email: string;
    indirizzo: string;
    provincia: string;
    messaggio: string;
    curriculum?: File | null;
    dataCaricamento?: string;
}