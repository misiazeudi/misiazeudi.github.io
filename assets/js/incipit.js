const disegni = [

    { file: "aeroplano1278.jpg", titolo: "Aeroplano", anno: "1978" },
    { file: "ares_180.jpg", titolo: "Ares", anno: "1980" },
    { file: "ares80.jpg", titolo: "Ares", anno: "1980" },
    { file: "aretusa80.jpg", titolo: "Aretusa", anno: "1980" },
    { file: "bambino190274.jpg", titolo: "Bambino", anno: "1974" },
    { file: "casa291175.jpg", titolo: "Casa", anno: "1975" },
    { file: "citta84.jpg", titolo: "Città", anno: "1984" },
    { file: "foca1279.jpg", titolo: "Foca", anno: "1979" },
    { file: "foca190274.jpg", titolo: "Foca", anno: "1974" },
    { file: "formichiere091175.jpg", titolo: "Formichiere", anno: "1975" },
    { file: "giullare02.jpg", titolo: "Giullare", anno: "2002" },
    { file: "managua.jpg", titolo: "Managua", anno: "" },
    { file: "maschera02_1.jpg", titolo: "Maschera", anno: "2002" },
    { file: "maschera02.jpg", titolo: "Maschera", anno: "2002" },
    { file: "necker80.jpg", titolo: "Necker", anno: "1980" },
    { file: "necker81.jpg", titolo: "Necker", anno: "1981" },
    { file: "necker180.jpg", titolo: "Necker", anno: "1980" },
    { file: "papero.jpg", titolo: "Papero", anno: "1977" },
    { file: "pellicano100977.jpg", titolo: "Pellicano", anno: "1977" },
    { file: "re02.jpg", titolo: "Re", anno: "2002" },
    { file: "regina02.jpg", titolo: "Regina", anno: "2002" },
    { file: "senzatitolo1180.jpg", titolo: "Senza titolo", anno: "1980" }

];

// Ordinamento cronologico
disegni.sort((a, b) => {
    return (Number(a.anno) || 9999) - (Number(b.anno) || 9999);
});

// Creazione della galleria
const galleria = document.querySelector(".galleria-incipit");

disegni.forEach(disegno => {

    const percorso = "../images/incipit/" + disegno.file;

    galleria.insertAdjacentHTML("beforeend", `

        <figure class="disegno">

            <a href="${percorso}" target="_blank" rel="noopener">
                <img
                    src="${percorso}"
                    alt="${disegno.titolo} ${disegno.anno}"
                    loading="lazy"
                >
            </a>

            <figcaption>
                <span class="titolo-opera">
                    ${disegno.titolo}
                </span>

                <span class="anno-opera">
                    ${disegno.anno || "s.d."}
                </span>
            </figcaption>

        </figure>

    `);

});