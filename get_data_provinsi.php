<?php
header("Content-Type: application/json");

$host = "localhost";
$user = "root";
$pass = "";
$db   = "db_sie2";

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    echo json_encode(["error" => "Database connection failed"]);
    exit;
}

$provinsi = isset($_GET['provinsi']) ? $_GET['provinsi'] : '';

$provinsi = str_replace("_", " ", strtolower($provinsi));
$provinsi = ucwords($provinsi);

// Ambil semua data lengkap per tahun
$sql = "
    SELECT 
        tahun,
        jumlah_penduduk,
        produksi_kg,
        konsumsi_kapita,
        supply_kg,
        demand_kg,
        fulfillment
    FROM sie_supply_demand
    WHERE provinsi = '$provinsi'
    ORDER BY tahun ASC
";

$result = $conn->query($sql);

$data = [];

while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

echo json_encode($data);
?>
