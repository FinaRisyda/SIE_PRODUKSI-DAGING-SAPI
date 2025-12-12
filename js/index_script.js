document.addEventListener('DOMContentLoaded', function () {

    // ==========================
    //  MODAL
    // ==========================
    const backdrop = document.getElementById('modalBackdrop');
    const modalTitle = document.getElementById('modalTitle');
    const modalMessage = document.getElementById('modalMessage');
    const cancelBtn = document.getElementById('cancelBtn');
    const goBtn = document.getElementById('goBtn');

    // dipanggil dari iframe
    window.openModal = function(name){
        modalTitle.textContent = "Konfirmasi menuju daerah";
        modalMessage.textContent = `Kamu akan menuju: ${name}. Klik "Lanjut" untuk membuka halaman.`;   

        backdrop.style.display = "flex";

        let filename = "page_provinsi/" + name.toLowerCase().replace(/ /g, "_") + ".html";

        goBtn.onclick = function(){
            window.location.href = filename;
        };

        cancelBtn.onclick = closeModal;

        document.addEventListener("keydown", escHandler);
    }

    function closeModal(){
        backdrop.style.display = "none";
        document.removeEventListener("keydown", escHandler);
    }

    function escHandler(e){
        if(e.key === "Escape") closeModal();
    }


    // ==========================
    //  LOAD DATA TOP 3
    // ==========================
    if (document.querySelector("#chart-terkecil")) {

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
    }

});
