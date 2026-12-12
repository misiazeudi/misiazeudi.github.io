// Percorso della cartella principale del sito
const base = new URL("../../", document.currentScript.src).href;

// Creazione del menu
document.body.insertAdjacentHTML("afterbegin", `

    <button id="menu-toggle"
            aria-label="Apri menu"
            aria-controls="side-menu"
            aria-expanded="false">
        ☰
    </button>

    <div id="menu-overlay"></div>

    <nav id="side-menu" aria-label="Menu principale">

        <button id="menu-close" aria-label="Chiudi menu">
            &times;
        </button>

        <a href="${base}index.html">Home</a>

        <details>
            <summary>Portfolio</summary>

            <div class="submenu">
                <a href="${base}src/opere_c.html">Opere C</a>
                <a href="${base}src/opere_e.html">Opere E</a>
                <a href="${base}src/mostra_c.html">Mostra C</a>
                <a href="${base}src/mostra_e.html">Mostra E</a>
            </div>
        </details>

        <details>
            <summary>Info sull'artista</summary>

            <div class="submenu">

                <a href="${base}src/dettagli.html">Incipit</a>

                <details>
                    <summary>Interviste</summary>

                    <div class="submenu">
                        <a href="${base}src/intervista_2011.html">
                            2011
                        </a>

                        <a href="${base}src/intervista_2024.html">
                            2024
                        </a>
                    </div>
                </details>
                <a href="${base}src/ritratto.html">Ritratto</a>

            </div>
        </details>

        <details>
            <summary>Contatto</summary>

            <div class="submenu">
                <a href="mailto:p.boetschi@bluewin.ch">
                    p.boetschi@bluewin.ch
                </a>
            </div>
        </details>

            <div class="menu-artist">
                <img src="${base}images/IMG_E6208 (1).jpg"
                    alt="Patric Boetschi">

                <h2>Patric Boetschi</h2>
            </div>

    </nav>
    
`);

// Elementi del menu
const menu = document.getElementById("side-menu");
const openButton = document.getElementById("menu-toggle");
const closeButton = document.getElementById("menu-close");
const overlay = document.getElementById("menu-overlay");

// Apertura
function openMenu() {
    menu.classList.add("open");
    overlay.classList.add("open");
    openButton.setAttribute("aria-expanded", "true");
    closeButton.focus();
}

// Chiusura
function closeMenu() {
    menu.classList.remove("open");
    overlay.classList.remove("open");
    openButton.setAttribute("aria-expanded", "false");
    openButton.focus();
}

// Interazioni
openButton.addEventListener("click", openMenu);
closeButton.addEventListener("click", closeMenu);
overlay.addEventListener("click", closeMenu);

// Chiusura con ESC
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && menu.classList.contains("open")) {
        closeMenu();
    }
});