export const Hero = () => {
    return (
        <div className="p-5 bg-dark header" id="hero">
            <div className="container-fluid py-5 text-white d-flex justify-content-start">
                <div>
                    <h1 className="display-5 fw-bold">Simple Agency cerca te!</h1>
                    <p className="col-md-8 fs-4">
                        Siamo alla ricerca di un Web Developer per il nostro nuovo progetto!
                        Candidati ora, caricando il tuo curriculum vitae.
                    </p>
                    <a type="button" href="#form" className="btn main-color btn-lg text-white">Carica il tuo CV</a>
                </div>
            </div>
        </div>
    )
}