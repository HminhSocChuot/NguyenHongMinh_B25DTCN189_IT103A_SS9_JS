let order = [
  "Đơn hàng A",
  "Đơn hàng B",
  "Đơn hàng C",
  "Đơn hàng D",
  "Đơn hàng E",
];
let revenues = [1500, 2800, 1200, -500, 3200];


const orderReport = order.map((element, index) => {
  return `${element} mang về ${revenues[index]} USD`;
});
console.log(orderReport);