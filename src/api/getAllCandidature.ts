import type { CandidaturaType } from "@/types/CandidaturaType";
import { BASE_URL } from "./config"

export const getAllCandidature = async (txt: string): Promise<CandidaturaType[]> => {
    const response = await fetch(`${BASE_URL}?txt=${encodeURIComponent(txt)}`);

    if(!response.ok) {
        throw new Error(`Errore nel caricamento delle candidature per ${txt}`)
    }

    const data = response.json();

    return data;
}