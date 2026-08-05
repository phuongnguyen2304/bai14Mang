// mảng 2 chiều quản lý ghế
// 0 = trống
// 1 = đã đặt
let cinemaSeats = [
    [0,1,0,0,0],
    [0,0,1,0,0],
    [1,0,0,0,1],
    [0,0,0,1,0],
];
// mảng 1 chiều danh sách chờ
let waitlistArray = [
    "NguyenVanA",
    "TranThiB",
    "LeVanC"
];
// hiển thị sơ đồ ghế
function displaySeats() {
    console.log("===== SƠ ĐỒ GHẾ =====");
    for (let i = 0; i < cinemaSeats.length; i++) {
        let row = "";
        for (let j = 0; j < cinemaSeats[i].length; j++) {
            row += cinemaSeats[i][j] + "";
        }
        console.log(row);
    }
}

// đặt ghế
function bookSeat(row, col) {
    // ktra index
    if (row < 0 ||
        row >= cinemaSeats.length ||
        col < 0 ||
        col >= cinemaSeats[row].length
    ){
        console.log("Lỗi: toạ độ ghế không hợp lệ.");
        return;
    }
    // ghế đã đặt'
    if (cinemaSeats[row][col] === 1){
        console.log("Ghế (" + row + "," + col + ") đã có người đặt.");
        return;

    }
    // đặt ghế
    cinemaSeats[row][col] = 1;
    console.log("Đặt ghế (" + row + "," + col + ") thành công.");
}
// thêm khách hàng chờ
function addCustomerToWaitlist(name) {
    waitlistArray.push(name);
    console.log(name + " đã được thêm vào danh sách chờ.");
}
// phục vụ khách tiếp theo
function serveNextCustomer() {
    if (waitlistArray.length === 0) {
        console.log("Danh sách chờ đang trống.");
        return;
    }
    let customer = waitlistArray.shift();
    console.log("Đang phục vụ: " + customer);
}
// hiển thị danh sách chờ
function showWaitlist() {
    console.log("===== DANH SÁCH CHỜ =====");
    console.log(waitlistArray);
}
// test chương trình
displaySeats();
console.log("----------------");
bookSeat(0, 0);
bookSeat(0,1);
bookSeat(3,2);
bookSeat(-1, 3);
bookSeat(10,10);
console.log("----------------");

displaySeats();

console.log("----------------");

showWaitlist();

addCustomerToWaitlist("PhamVanD");

addCustomerToWaitlist("LeThiE");

showWaitlist();

console.log("----------------");

serveNextCustomer();

serveNextCustomer();

showWaitlist();