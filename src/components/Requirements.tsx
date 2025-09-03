import { Card } from "./utils/Card";
import { GridDisplay } from "./utils/GridDisplay";

const requirements = [
    {
        titolo: "Requisiti tecnici",
        item1: "Almeno 2 anni di esperienza con React",
        item2: "Conoscenza di framework CSS come Bootstrap o Chakra UI",
        item3: "Almeno 2 anni di esperienza con Java e il framework Spring Boot",
        item4: "Esperienza nell'uso di database SQL e NoSQL"
    },
    {
        titolo: "Soft skills",
        item1: "Buona attitudine a lavorare in gruppo",
        item2: "Capacità di gestire positivamente le relazioni interpersonali",
        item3: "Orientamento all'apprandimento continuo",
        item4: "Ottime capacità di problem solving"
    },
    {
        titolo: "Requisiti tecnici",
        item1: "Conoscenza di altri framework come Angular o Vue",
        item2: "Esperienza con altri linguaggi di programmazione per il backend, come Node.js",
        item3: "Portfolio con almeno un progetto interamente sviluppato, da presentare al responsabile del progetto",
    }
]

export const Requirements = () => {
    return(
        <section id="requirements">
            <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
                Requisiti del candidato
            </h2>

            <GridDisplay gap="20px" maxW="1200px">
                {requirements.map((r) => (
                    <Card
                        key={r.titolo}
                        titolo={r.titolo}
                        item1={r.item1}
                        item2={r.item2}
                        item3={r.item3}
                        item4={r.item4}
                    />
                ))}
            </GridDisplay>
        </section>
    )
};
