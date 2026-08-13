export function Timeline() {

    return `

<section class="timeline-section" id="timeline">

    <div class="container">

        <div class="section-header">

            <span class="section-tag">
            Sejarah Indonesia
            </span>

            <h2>
                Perjalanan Bangsa Indonesia
            </h2>

            <p>
                Jelajahi perjalanan panjang Indonesia dari masa kerajaan hingga Indonesia modern.
            </p>

        </div>

        <div class="timeline-layout">

            <!-- Sidebar Timeline kiri (diisi via JS) -->
            <aside class="timeline-sidebar" id="timeline-sidebar">
                <div style="text-align:center; padding:2rem 1rem; color:var(--text-muted, #b8c4d2);">
                    <p>Memuat timeline...</p>
                </div>
            </aside>

            <!-- Panel kanan: gambar + info -->
            <div class="timeline-content">

                <div class="timeline-image">
                    <img
                        id="timeline-image"
                        src=""
                        alt=""
                    >
                </div>

                <div class="timeline-info">
                    <span id="timeline-date"></span>
                    <h3 id="timeline-title">Memuat data...</h3>
                    <p id="timeline-description">Silakan tunggu sebentar.</p>
                    <!-- <button class="timeline-btn">Explore History →</button> -->
                </div>

            </div>

        </div>

    </div>

</section>

`;

}
