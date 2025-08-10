// 先準備一個捷運站陣列
const stations = [
    "台北車站",
    "忠孝復興",
    "西門",
    "士林",
    "板橋",
    "淡水",
    "中山",
    "新店"
];

// 綁定按鈕點擊事件
document.getElementById("select-btn").addEventListener("click", function () {
    const randomIndex = Math.floor(Math.random() * stations.length);
    const selectedStation = stations[randomIndex];
    alert("今天去：" + selectedStation);
});