import { useCandidaturaForm } from "@/hooks/useCandidaturaForm";

export const FormCandidature = () => {
    const {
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
    } = useCandidaturaForm();

    return (
        <section id="form" className="d-flex justify-content-center align-items-center py-5" >
            <div className="container" style={{ maxWidth: "800px" }}>
                <div className="card shadow">
                    <div className="card-body">
                        <h2 className="text-center mb-4" style={{ color: "#415A77" }}>Invia la tua candidatura</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label">Nome</label>
                                <input type="text" className="form-control rounded-pill w-100" style={{ borderColor: "#415A77" }} value={nome} onChange={e => setNome(e.target.value)} required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Cognome</label>
                                <input type="text" className="form-control rounded-pill w-100" style={{ borderColor: "#415A77" }} value={cognome} onChange={e => setCognome(e.target.value)} required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Email</label>
                                <input type="email" className={`form-control rounded-pill w-100 ${emailError && "is-invalid"}`} style={{ borderColor: "#415A77" }} value={email} onChange={e => setEmail(e.target.value)} required />
                                {emailError && <div className="text-danger mt-1">{emailError}</div>}
                            </div>

                            <div className="mb-3" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                                <div>
                                    <label className="form-label">Indirizzo</label>
                                    <input type="text" className="form-control rounded-pill w-100" style={{ borderColor: "#415A77" }} value={indirizzo} onChange={e => setIndirizzo(e.target.value)} required />
                                </div>
                                <div>
                                    <label className="form-label">Provincia</label>
                                    <input type="text" className="form-control rounded-pill w-100" style={{ borderColor: "#415A77" }} value={provincia} onChange={e => setProvincia(e.target.value)} required />
                                </div>
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Messaggio</label>
                                <textarea className={`form-control rounded-pill w-100 ${descriptionError && "is-invalid"}`} style={{ borderColor: "#415A77" }} value={messaggio} onChange={e => setMessaggio(e.target.value)} rows={3} required />
                                {descriptionError && <div className="text-danger mt-1">{descriptionError}</div>}
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Curriculum (PDF)</label>
                                <input
                                    type="file"
                                    className="form-control"
                                    accept=".pdf"
                                    onChange={(e) => e.target.files && setCurriculum(e.target.files[0])}
                                    required
                                />
                                {curriculum && <small className="text-muted">File selezionato: {curriculum.name}</small>}
                            </div>

                            <button type="submit" className="btn w-100 rounded-pill text-white" style={{ backgroundColor: "#415A77" }} disabled={!isFormValid || loading}>
                                {loading ? "Invio in corso..." : "Invia la candidatura"}
                            </button>

                            {formMessage && <p className="text-center mt-3" style={{ color: formMessage.type === 'error' ? 'red' : 'green' }}>{formMessage.text}</p>}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};
