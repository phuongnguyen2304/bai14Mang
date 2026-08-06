const ticketPrices = [50000, 90000, 120000];
const ticketTypes = ["Normal", "VIP", "Couple"];
const seatMap = [
    [0,0,1,0,0],
    [0,1,0,0,0],
    [0,0,0,1,0],
    [1,0,0,0,0],
    [0,0,0,0,0]
];
// hiển thị sơ đồ ghế
function displaySeatMap() {
    console.log("===== SƠ ĐỒ GHẾ =====");
    for (let i = 0; i < seatMap.length; i++) {
        let row = "";
        for (let j = 0; j < seatMap[i].length; j++) {
            row += seatMap[i][j] + "";
        }
        console.log(row);
    }
    console.log("=====================");
}

// đặt ghế
function bookSeat(row, col, ticketTypeIndex) {
    // kiểm tra hàng
    if (row < 0 || row >= seatMap.length) {
        console.log("Hàng ghế không tồn tại!");
        return;
    }
    // kiểm tra cột
    if (col < 0 || col >= seatMap[row].length) {
        console.log("Cột ghế không tồn tại!");
        return;
    }
    // kiểm tra loại vé
    if (ticketTypeIndex <0 || ticketTypeIndex >= ticketPrices.length) {
        console.log("Loại vé không hợp lệ!");
        return;
    }
    // ghế đã có người
    if (seatMap[row][col] === 1) {
        console.log("Ghế đã được đặt");
        return;
    }
    // đặt ghế
    seatMap[row][col] = 1;

    console.log("================================");
    console.log("ĐẶT GHẾ THÀNH CÔNG");
    console.log("Hàng:", row);
    console.log("Cột:", col);
    console.log("Loại vé:", ticketTypes[ticketTypeIndex]);
    console.log("Giá:", ticketPrices[ticketTypeIndex].toLocaleString() + " VNĐ");
    console.log("================================");
}

// tính tổng số ghế đã đặt
function countBookedSeats() {
    let total = 0;
    for (let i = 0; i < seatMap.length; i++) {
        for (let j = 0; j < seatMap[i].length; j++ ) {
            if (seatMap[i][j] === 1) {
                total++;
            }
        }
    }
    return total;
}

// tính doanh thu
// giả sử mọi vé đã đặt đều là vé Normal
function calculateRevenue() {
    const revenue = countBookedSeats() * ticketPrices[0];
    console.log("Doanh thu tạm tính:", revenue.toLocaleString() + " VNĐ");
}

// chương trình chạy thử
displaySeatMap();
bookSeat(0,0,0);
bookSeat(0,2,1);
bookSeat(-1, 2, 0);
bookSeat(8,1,0);
bookSeat(2,10,0);
bookSeat(2,2,5);
displaySeatMap();
console.log("Tổng ghế đã đặt:", countBookedSeats());
calculateRevenue();