import { useState, useEffect } from "react";
import type { CandidaturaType } from "@/types/CandidaturaType";
import { usePostCandidatura } from "@/hooks/usePostCandidatura";

export const useCandidaturaForm = () => {
  const [nome, setNome] = useState("");
  const [cognome, setCognome] = useState("");
  const [email, setEmail] = useState("");
  const [indirizzo, setIndirizzo] = useState("");
  const [provincia, setProvincia] = useState("");
  const [messaggio, setMessaggio] = useState("");
  const [curriculum, setCurriculum] = useState<File | null>(null);

  const [emailError, setEmailError] = useState("");
  const [descriptionError, setDescriptionError] = useState("");
  const [formMessage, setFormMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const { submit, loading, error, success } = usePostCandidatura();

  const validateEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const countWords = (text: string) => text.trim().split(/\s+/).length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormMessage(null);

    let valid = true;
    setEmailError("");
    setDescriptionError("");

    if (!validateEmail(email)) {
      setEmailError("Inserisci un'email valida.");
      valid = false;
    }

    if (countWords(messaggio) > 3000) {
      setDescriptionError("La descrizione non può superare le 3000 parole.");
      valid = false;
    }

    if (valid) {
      const formData: CandidaturaType = {
        nome,
        cognome,
        email,
        indirizzo,
        provincia,
        messaggio,
        curriculum,
      };
      await submit(formData);
    }
  };

  useEffect(() => {
    if (success) {
      setFormMessage({ type: 'success', text: "Candidatura inviata con successo!" });
      // Reset form
      setNome(""); setCognome(""); setEmail(""); setIndirizzo(""); setProvincia(""); setMessaggio(""); setCurriculum(null);
    } else if (error) {
      setFormMessage({ type: 'error', text: "Errore nell'invio della candidatura. Riprova." });
    }
  }, [success, error]);

  const isFormValid =
    nome &&
    cognome &&
    email &&
    indirizzo &&
    provincia &&
    messaggio &&
    curriculum &&
    validateEmail(email) &&
    countWords(messaggio) <= 3000;

  return {
    nome, setNome,
    cognome, setCognome,
    email, setEmail,
    indirizzo, setIndirizzo,
    provincia, setProvincia,
    messaggio, setMessaggio,
    curriculum, setCurriculum,
    emailError,
    descriptionError,
    formMessage,
    handleSubmit,
    isFormValid,
    loading
  };
};
