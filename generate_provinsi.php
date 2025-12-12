<?php

$provinsi = [
    "aceh",
    "sumatera_utara",
    "sumatera_barat",
    "riau",
    "kepulauan_riau",
    "jambi",
    "bengkulu",
    "sumatera_selatan",
    "bangka_belitung",
    "lampung",
    "jakarta",
    "banten",
    "jawa_barat",
    "jawa_tengah",
    "di_yogyakarta",
    "jawa_timur",
    "bali",
    "nusa_tenggara_barat",
    "nusa_tenggara_timur",
    "kalimantan_barat",
    "kalimantan_tengah",
    "kalimantan_selatan",
    "kalimantan_timur",
    "kalimantan_utara",
    "sulawesi_utara",
    "gorontalo",
    "sulawesi_tengah",
    "sulawesi_barat",
    "sulawesi_selatan",
    "sulawesi_tenggara",
    "maluku",
    "maluku_utara",
    "papua",
    "papua_barat",
    "papua_selatan",
    "papua_tengah",
    "papua_pegunungan",
    "papua_barat_daya"
];

foreach($provinsi as $p){
    $nama = strtoupper(str_replace("_", " ", $p));

    $content = "
<!DOCTYPE html>
<html lang='id'>
<head>
    <meta charset='UTF-8'>
    <title>Provinsi $nama</title>
</head>
<body>
    <h1>HALAMAN PROVINSI: $nama</h1>
    <p>Ini adalah halaman otomatis untuk provinsi <b>$nama</b>.</p>
</body>
</html>
    ";

    file_put_contents("$p.html", $content);
}
echo "<h2>SELESAI! CEK FOLDER KAMU.</h2>";

