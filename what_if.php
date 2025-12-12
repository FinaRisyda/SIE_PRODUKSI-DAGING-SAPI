<?php
header("Content-Type: application/json");

$host = "localhost";
$user = "root";
$pass = "";
$db   = "db_sie2";

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    echo json_encode(["error" => "DB connection failed"]);
    exit;
}

$provinsi = $_GET['provinsi'];
$pop_change = floatval($_GET['pop']);
$prod_change = floatval($_GET['prod']);
$cons_change = floatval($_GET['cons']);

$sql = "
    SELECT tahun, jumlah_penduduk, produksi_kg, konsumsi_kapita 
    FROM sie_supply_demand 
    WHERE provinsi = '$provinsi'
";

$res = $conn->query($sql);

$data = [];

while ($row = $res->fetch_assoc()) {
    $pop = $row["jumlah_penduduk"] * (1 + $pop_change);
    $prod = $row["produksi_kg"] * (1 + $prod_change);
    $cons = $row["konsumsi_kapita"] + $cons_change;

    $supply = $prod * 1000;
    $demand = $pop * $cons;
    $fulfill = ($demand == 0) ? 0 : ($supply / $demand);

    $data[] = [
        "tahun" => $row["tahun"],
        "populasi" => $pop,
        "produksi" => $prod,
        "konsumsi" => $cons,
        "supply" => $supply,
        "demand" => $demand,
        "fulfillment" => $fulfill
    ];
}

echo json_encode($data);
?>
