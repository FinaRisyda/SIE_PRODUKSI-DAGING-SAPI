document.addEventListener('DOMContentLoaded', function () {

    // ==========================
    //  MODAL
    // ==========================
    const backdrop = document.getElementById('modalBackdrop');
    const modalTitle = document.getElementById('modalTitle');
    const modalMessage = document.getElementById('modalMessage');
    const cancelBtn = document.getElementById('cancelBtn');
    const goBtn = document.getElementById('goBtn');

    

    function closeModal(){
        backdrop.style.display = "none";
        backdrop.setAttribute("aria-hidden", "true");
        document.removeEventListener("keydown", escHandler);
    }

    function escHandler(e){
        if(e.key === "Escape") closeModal();
    }


    // ==========================
    //  SVG KLIK PROVINSI
    // ==========================
    const svg = document.querySelector("svg");
    if (svg) {
        svg.querySelectorAll("path").forEach(el => {
            el.classList.add("provinsi");
            el.style.cursor = "pointer";

            el.addEventListener("click", function () {
            let name = el.getAttribute("data-name") || el.id;
            window.parent.openModal(name);
        });

        });
    }


    // ==========================
    //  LOAD DATA TOP 3
    // ==========================
    fetch("get_data.php")
        .then(res => res.json())
        .then(data => renderCharts(data));


    function renderCharts(data) {
        let sorted = data.sort((a, b) => a.produksi_per_kapita - b.produksi_per_kapita);

        let terkecil = sorted.slice(0, 3);
        let terbesar = sorted.slice(-3);

        let kecilBox = document.querySelector("#chart-terkecil");
        let besarBox = document.querySelector("#chart-terbesar");

        kecilBox.innerHTML = "";
        besarBox.innerHTML = "";

        terkecil.forEach(item => {
            kecilBox.innerHTML += `
                <div class="chart-item">
                    <div class="chart-bar" style="height:${item.produksi_per_kapita * 40}px;"></div>
                    <div class="chart-label">${item.provinsi} (${item.produksi_per_kapita})</div>
                </div>
            `;
        });

        terbesar.forEach(item => {
            besarBox.innerHTML += `
                <div class="chart-item">
                    <div class="chart-bar" style="height:${item.produksi_per_kapita * 40}px;"></div>
                    <div class="chart-label">${item.provinsi} (${item.produksi_per_kapita})</div>
                </div>
            `;
        });
    }


});
