let numbers = [];
let choice;

do {
    choice = prompt(
        "MENU XỬ LÝ SỐ NGUYÊN\n" +
        "1. Nhập danh sách số nguyên\n" +
        "2. Tính trung bình các số\n" +
        "3. Tìm số chẵn lớn nhất\n" +
        "4. Tìm số lẻ nhỏ nhất\n" +
        "5. Thoát\n" +
        "Nhập lựa chọn của bạn:"
    );

    switch (choice) {
        case "1":
            numbers = []; // làm mới danh sách
            let n = Number(prompt("Nhập số lượng số nguyên:"));

            for (let i = 0; i < n; i++) {
                let num = Number(prompt("Nhập số nguyên thứ " + (i + 1) + ":"));
                numbers.push(num);
            }

            alert("Đã nhập xong danh sách số nguyên!");
            break;

        case "2":
            if (numbers.length === 0) {
                alert("Danh sách đang trống, vui lòng nhập số trước!");
            } else {
                let sum = 0;
                for (let i = 0; i < numbers.length; i++) {
                    sum += numbers[i];
                }
                let avg = sum / numbers.length;
                alert("Trung bình các số = " + avg);
            }
            break;

        case "3":
            if (numbers.length === 0) {
                alert("Danh sách đang trống!");
            } else {
                let maxEven = null;

                for (let i = 0; i < numbers.length; i++) {
                    if (numbers[i] % 2 === 0) {
                        if (maxEven === null || numbers[i] > maxEven) {
                            maxEven = numbers[i];
                        }
                    }
                }

                if (maxEven === null) {
                    alert("Không có số chẵn trong danh sách!");
                } else {
                    alert("Số chẵn lớn nhất là: " + maxEven);
                }
            }
            break;

        case "4":
            if (numbers.length === 0) {
                alert("Danh sách đang trống!");
            } else {
                let minOdd = null;

                for (let i = 0; i < numbers.length; i++) {
                    if (numbers[i] % 2 !== 0) {
                        if (minOdd === null || numbers[i] < minOdd) {
                            minOdd = numbers[i];
                        }
                    }
                }

                if (minOdd === null) {
                    alert("Không có số lẻ trong danh sách!");
                } else {
                    alert("Số lẻ nhỏ nhất là: " + minOdd);
                }
            }
            break;

        case "5":
            alert("Thoát chương trình xử lý số nguyên!");
            break;

        default:
            alert("Lựa chọn không hợp lệ, vui lòng nhập lại!");
    }

} while (choice !== "5");