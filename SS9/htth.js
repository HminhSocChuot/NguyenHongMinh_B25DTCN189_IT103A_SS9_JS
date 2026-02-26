let orders = ["Đơn hàng A", "Đơn hàng B", "Đơn hàng C", "Đơn hàng D", "Đơn hàng E"];
let revenues = [1500, 2800, 1200, -500, 3200];

let orderReports = orders.map((order, index) => {
    return `${order} mang về ${revenues[index]} USD`;
});

console.log("=== orderReports ===");
console.log(orderReports);

let totalValidRevenue = revenues
    .filter(revenue => revenue > 0)
    .reduce((sum, revenue) => sum + revenue, 0);

console.log("\n=== Total Valid Revenue ===");
console.log(totalValidRevenue);