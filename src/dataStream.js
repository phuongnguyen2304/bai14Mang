const rawUsers = [
    {id:1, name:"Alice", role: "VIP", email: "alice@mail.com", totalSpent: 500},
    {id: 2, name: "Bob", role: "MEMBER", email: "bob@mail.com", totalSpent: 120},
    {id: 3, name: "Charlie", role: "VIP", email: "charlie@mail.com", totalSpent: 800},
    {id: 4, name: "David", role: "GUEST", email: "david@mail.com", totalSpent: 50}
];

// bài 1: lấy email khách VIP
const modernVipEmails = rawUsers
    .filter(user => user.role === "VIP")
    .map(user => user.email);
console.log("VIP Emails:");
console.log(modernVipEmails);

// bài 2: tính tổng doanh thu VIP
const modernTotalRevenue = rawUsers
    .filter(user => user.role === "VIP")
    .reduce((total, user) => total + user.totalSpent, 0);
console.log("Total VIP Revenue: ");
console.log(modernTotalRevenue);

// kiểm thử dữ liệu nhiễu (Edge Cases)
const testUsers = [
    { id: 1, name: "Anna", role: "VIP", email: "anna@mail.com", totalSpent: 600 },
    { id: 2, name: "Ben", role: "vip", email: "ben@mail.com", totalSpent: 300 },
    { id: 3, name: "Chris", role: "VIP", totalSpent: 700 },
    { id: 4, name: "David", role: "VIP", email: "david@mail.com", totalSpent: "800" },
    { id: 5, name: "Emma", role: "VIP", email: "emma@mail.com", totalSpent: -100 },
    { id: 6, name: "Frank", role: "MEMBER", email: "frank@mail.com", totalSpent: 250 },
    { id: 7, name: "Grace", role: "VIP", email: "", totalSpent: 500 },
    { id: 8, name: "Helen", role: "VIP", email: "helen@mail.com", totalSpent: null },
    { id: 9, name: "Ian", role: "GUEST", email: "ian@mail.com", totalSpent: 50 },
    { id: 10, name: "Jack", role: "VIP", email: "jack@mail.com", totalSpent: 900 }
];

// lấy email hợp lệ
const safeVipEmails = testUsers
    .filter(user =>
        user.role === "VIP" &&
        typeof user.email === "string" &&
        user.email.trim() !== ""
    )
    .map(user => user.email);
console.log("Safe VIP Emails:");
console.log(safeVipEmails);

// tính tổng doanh thu hợp lệ
const safeTotalRevenue = testUsers
    .filter(user => user.role === "VIP")
    .reduce((total, user) => {
        const money = Number(user.totalSpent);

        if (Number.isFinite(money) && money >= 0) {
            return total + money;
        }

        return total;
    }, 0);

console.log("Safe Total Revenue:");
console.log(safeTotalRevenue);

// Mảng rỗng

const emptyUsers = [];

const emptyEmails = emptyUsers
    .filter(user => user.role === "VIP")
    .map(user => user.email);

const emptyRevenue = emptyUsers
    .filter(user => user.role === "VIP")
    .reduce((sum, user) => sum + user.totalSpent, 0);

console.log("Empty Emails:");
console.log(emptyEmails);

console.log("Empty Revenue:");
console.log(emptyRevenue);