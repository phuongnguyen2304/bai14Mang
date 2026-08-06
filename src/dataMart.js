const orders = [
    {id: 1, status: "Delivered", price: 100, tax: 10},
    {id: 2, status: "Cancelled", price: 200, tax: 20},
    {id: 3, status: "Delivered", price: 300, tax: 30}
];

// tính tổng doanh thu của các đơn hàng đã giao
// ko làm thay đổi dữ liệu gốc
const calculateTotalRevenue = (orderList) =>
    orderList
        .filter(order => order.status === "Delivered")
        .map(order => order.price + order.tax)
        .reduce((total, price) => total + price, 0);

// test case 1
console.log("===== TEST CASE 1 =====");
console.log("Input:");
console.table(orders);

console.log("Total Revenue:");
console.log(calculateTotalRevenue(orders));

// test case 2
console.log("\n===== TEST CASE 2 =====");
const emptyOrders = [];
console.log("Input:");
console.table(emptyOrders);
console.log("Total Revenue:");
console.log(calculateTotalRevenue(emptyOrders));

// test case 3
console.log("\n===== TEST CASE 3 =====");
const cancelledOrders = [
    {id: 1, status: "Cancelled", price: 100, tax: 10},
    {id: 2, status: "Pending", price: 200, tax: 20},
    {id: 3, status: "Returned", price: 300, tax: 30}
];

console.table(cancelledOrders);
console.log("Total Revenue:");
console.log(calculateTotalRevenue(cancelledOrders));

// test case 4
console.log("\n===== TEST CASE 4 =====");
const mixedOrders = [
    {id: 1, status: "Delivered", price: 500, tax: 50},
    {id: 2, status: "Cancelled", price: 1000, tax: 100},
    {id: 3, status: "Delivered", price: 200, tax: 20},
    {id: 4, status: "Pending", price: 400, tax: 40},
    {id: 5, status: "Delivered", price: 300, tax: 30}
];

console.table(mixedOrders);
console.log("Total Revenue:");
console.log(calculateTotalRevenue(mixedOrders));

// test case 5
// KT DL gốc
console.log("\n===== TEST CASE 5 =====");
console.log("Original Array:");
console.table(orders);
calculateTotalRevenue(orders);
console.log("After Function:");
console.table(orders);
console.log("Result:");
console.log("Original array remains unchanged");



