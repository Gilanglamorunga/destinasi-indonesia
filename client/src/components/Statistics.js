import { statistics } from "../data/statistics.js";

export function Statistics() {

    return `

<section class="statistics" id="statistics">

    <div class="container">

        <div class="section-header">

            <span class="section-tag">
                📊 Indonesia in Numbers
            </span>

            <h2>
                Indonesia Dalam Angka
            </h2>

            <p>
                Sebuah negara kepulauan yang kaya akan budaya,
                bahasa, keanekaragaman hayati, serta keindahan
                alam yang mendunia.
            </p>

        </div>

        <div class="statistics-grid">

            ${statistics.map(item => `

            <div class="stat-card">

                <div class="stat-icon">

                    ${item.icon}

                </div>

                <h3>

                    <span
                        class="counter"
                        data-target="${item.value}"
                    >
                        0
                    </span>${item.suffix}

                </h3>

                <p>

                    ${item.label}

                </p>

            </div>

            `).join("")}

        </div>

    </div>

</section>

`;

}