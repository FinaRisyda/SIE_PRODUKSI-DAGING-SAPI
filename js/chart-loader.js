const sheetURL = "penduduk.csv";

async function ambilDataProvinsi(namaProvinsi) {
    const res = await fetch(sheetURL);
    const csv = await res.text();

    const rows = csv.split("\n").map(r => r.split(","));
    const header = rows[0];
    
const provinsiIndex = header.findIndex(h => h.trim().toLowerCase() === "provinsi");

const row = rows.find(r => r[provinsiIndex].trim().toLowerCase() === namaProvinsi.toLowerCase());

    if (!row) return null;

    const data = {};

    header.forEach((col, i) => {
        if (i !== provinsiIndex) data[col] = Number(row[i]);
    });

    return data;
}
let myChart = null;

function tampilkanChart(namaProvinsi, dataObj) {
    const ctx = document.getElementById("chartProvinsi").getContext("2d");

    if (myChart) myChart.destroy();

    myChart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: Object.keys(dataObj),
            datasets: [{
                label: namaProvinsi,
                data: Object.values(dataObj)
            }]
        }
    });
}
