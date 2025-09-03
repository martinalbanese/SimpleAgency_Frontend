import { postCandidatura } from "@/api/postCandidatura";
import type { CandidaturaType } from "@/types/CandidaturaType";
import { useState } from "react";

export const usePostCandidatura = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const submit = async (candidatura: CandidaturaType) => {
        setLoading(true);
        setError(null);
        setSuccess(false);

        try {
            await postCandidatura(candidatura);
            setSuccess(true);
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setLoading(false)
        }
    }

    return { submit, loading, error, success }
}