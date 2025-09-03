export const Footer = () => {
    return (
        <footer className="main-color fixed-bottom">
            <ul className="nav justify-content-center border-bottom p-2 mb-3 align-items-center w-100">
                <li className='nav-item'>
                    <a className='nav-link text-white' href='#'>Home</a>
                </li>
                <li className='nav-item'>
                    <a className='nav-link text-white' href='#about-us'>I nostri servizi</a>
                </li>
                <li className='nav-item'>
                    <a className='nav-link text-white' href='#project'>Il progetto</a>
                </li>
                <li className='nav-item'>
                    <a className='nav-link text-white' href='#requirements'>I requisiti del candidato</a>
                </li>

                <div className="ms-auto d-flex">
                    <li className='nav-item m-1'>
                        <a className='btn btn-primary' href='#form'>Carica il tuo CV</a>
                    </li>
                </div>
            </ul>
            <p className="text-center text-white">© 2025 Company, Inc</p>
        </footer >

    )
}

