<?php
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "db_sie2");

if ($conn->connect_error) {
    echo json_encode(["error" => $conn->connect_error]);
    exit;
}

$tahun = isset($_GET['tahun']) ? intval($_GET['tahun']) : 2019;

$sql = "SELECT provinsi, fulfillment 
        FROM sie_supply_demand 
        WHERE tahun = $tahun";

$result = $conn->query($sql);

$data = [];

while ($row = $result->fetch_assoc()) {
    $data[] = [
        "provinsi" => $row["provinsi"],
        "fulfillment" => (float)$row["fulfillment"]
    ];
}

echo json_encode($data);
