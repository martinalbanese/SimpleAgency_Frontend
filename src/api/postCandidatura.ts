import type { CandidaturaType } from "@/types/CandidaturaType";
import { BASE_URL } from "./config";

export const postCandidatura = async (c: CandidaturaType): Promise<CandidaturaType> => {
    const formData = new FormData();
    formData.append("nome", c.nome);
    formData.append("cognome", c.cognome);
    formData.append("email", c.email);
    formData.append("indirizzo", c.indirizzo);
    formData.append("provincia", c.provincia);
    formData.append("messaggio", c.messaggio);
    if(c.curriculum) {
        formData.append("curriculum", c.curriculum);
    }

    const response = await fetch(`${BASE_URL}/`, {
        method: 'POST',
        body: formData,
    });

    if(!response.ok) {
        throw new Error("Errore nel caricamento della candidatura");
    }

    const data = response.json();

    return data;    
}