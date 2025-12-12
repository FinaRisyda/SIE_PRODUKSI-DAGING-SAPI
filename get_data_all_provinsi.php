<?php
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "db_sie2");

if ($conn->connect_error) {
    echo json_encode(["error" => $conn->connect_error]);
    exit;
}

$sql = "SELECT DISTINCT provinsi FROM sie_supply_demand ORDER BY provinsi ASC";
$result = $conn->query($sql);

$data = [];

while ($row = $result->fetch_assoc()) {
    $data[] = $row["provinsi"];
}

echo json_encode($data);

