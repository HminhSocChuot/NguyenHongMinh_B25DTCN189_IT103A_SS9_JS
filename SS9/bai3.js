let choice;

do {
    choice = prompt(
        "MENU TÍNH TOÁN HÌNH HỌC\n" +
        "1. Tính diện tích hình tròn\n" +
        "2. Tính chu vi hình tròn\n" +
        "3. Tính diện tích hình chữ nhật\n" +
        "4. Tính chu vi hình chữ nhật\n" +
        "5. Thoát\n" +
        "Nhập lựa chọn của bạn:"
    );

    switch (choice) {
        case "1":
            let r1 = Number(prompt("Nhập bán kính hình tròn:"));
            let dienTichTron = Math.PI * r1 * r1;
            alert("Diện tích hình tròn = " + dienTichTron);
            break;

        case "2":
            let r2 = Number(prompt("Nhập bán kính hình tròn:"));
            let chuViTron = 2 * Math.PI * r2;
            alert("Chu vi hình tròn = " + chuViTron);
            break;

        case "3":
            let dai = Number(prompt("Nhập chiều dài hình chữ nhật:"));
            let rong = Number(prompt("Nhập chiều rộng hình chữ nhật:"));
            let dienTichHCN = dai * rong;
            alert("Diện tích hình chữ nhật = " + dienTichHCN);
            break;

        case "4":
            let d = Number(prompt("Nhập chiều dài hình chữ nhật:"));
            let r = Number(prompt("Nhập chiều rộng hình chữ nhật:"));
            let chuViHCN = 2 * (d + r);
            alert("Chu vi hình chữ nhật = " + chuViHCN);
            break;

        case "5":
            alert("Thoát chương trình tính toán hình học!");
            break;

        default:
            alert("Lựa chọn không hợp lệ, vui lòng nhập lại!");
    }

} while (choice !== "5");