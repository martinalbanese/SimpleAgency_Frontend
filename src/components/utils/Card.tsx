type CardProps = {
    nome?: string;
    cognome?: string;
    titolo?: string;
    description?: string;
    item1?: string;
    item2?: string;
    item3?: string;
    item4?: string;
};

export const Card = ({
    titolo,
    item1,
    item2,
    item3,
    item4
}: CardProps) => {
    return (
        <div
            className="card"
            style={{ width: "18rem" }}
            onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = "scale(1.05)";
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                    "0 8px 24px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = "scale(1)";
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                    "0 4px 12px rgba(0,0,0,0.1)";
            }}
        >
            <div className="card-body d-flex flex-column justify-content-center align-items-center">
                <h4 className="card-title">{titolo}</h4>
                <ul style={{ listStyleType: "disc", paddingLeft: "20px", color: "main-color" }}>
                    {[item1, item2, item3, item4]
                        .filter(Boolean) 
                        .map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                </ul>
            </div>
        </div>
    );
};
