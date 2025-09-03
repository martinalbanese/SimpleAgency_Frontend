export const ServicesSection = () => {
    return (
        <div id="about-us">
            <div className="d-none d-lg-block" id="about-us">
                <div className="p-4 text-center">
                    <h2>I nostri servizi</h2>
                </div>
                <div className="row g-0">
                    <div className="col-4 col-md-4 container d-flex justify-content-center align-items-center">
                        <div className="ml-2">
                            <h3>Web Design</h3>
                            <p className="lead">
                                Definiamo percorsi strategici digitali su misura orientati a intercettare le esigenze emergenti del mercato, sviluppando soluzioni in grado di trasformare radicalmente logiche e processi aziendali consolidati.
                            </p>
                        </div>
                    </div>
                    <div className="col-sm-6 col-md-6">
                        <div className="col-image-right-wd"></div>
                    </div>
                </div>
                <div className="row g-0">
                    <div className="col-sm-6 col-md-6">
                        <div className="col-image-left"></div>
                    </div>
                    <div className="col-4 col-md-4 container d-flex justify-content-center align-items-center">
                        <div className="ml-2">
                            <h3>Sviluppo Web</h3>
                            <p className="lead">
                                Progettiamo esperienze digitali distintive, combinando estetica rigorosa e funzionalità evolute, per esprimere al meglio identità aziendali complesse e dialogare con utenti esigenti.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="row g-0">
                    <div className="col-4 col-md-4 container d-flex justify-content-center align-items-center">
                        <div className="ml-2">
                            <h3>Social Media Marketing</h3>
                            <p className="lead">
                                Realizziamo piattaforme digitali tailor-made, dove tecnologia avanzata e precisione artigianale si fondono per trasformare concept strategici in esperienze web performanti, scalabili e distintive.
                            </p>
                        </div>
                    </div>
                    <div className="col-sm-6 col-md-6">
                        <div className="col-image-right"></div>
                    </div>
                </div>
            </div>

            {/* Mobile Heroes */}
            <div className="d-lg-none">
                <div className="container">
                    <div className="p-4 text-center">
                        <h2>I nostri servizi</h2>
                    </div>
                    <div className="m-2">
                        <div className="col-image-right-wd"></div>
                        <div className="mt-2">
                            <h3>Web Design</h3>
                            <p className="lead">
                                Definiamo percorsi strategici digitali su misura orientati a intercettare le esigenze emergenti del mercato, sviluppando soluzioni in grado di trasformare radicalmente logiche e processi aziendali consolidati.
                            </p>
                        </div>
                    </div>
                    <div className="m-2">
                        <div className="col-image-left"></div>
                        <div className="mt-2">
                            <h3>Sviluppo Web</h3>
                            <p className="lead">
                                Progettiamo esperienze digitali distintive, combinando estetica rigorosa e funzionalità evolute, per esprimere al meglio identità aziendali complesse e dialogare con utenti esigenti.
                            </p>
                        </div>
                    </div>
                    <div className="mt-2">
                        <div className="col-image-right"></div>
                        <div className="mt-2">
                            <h3>Social Media Marketing</h3>
                            <p className="lead">
                                Realizziamo piattaforme digitali tailor-made, dove tecnologia avanzata e precisione artigianale si fondono per trasformare concept strategici in esperienze web performanti, scalabili e distintive.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}