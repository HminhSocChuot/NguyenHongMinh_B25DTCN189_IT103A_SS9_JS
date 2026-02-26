let students = [];
let choice;

do {
    choice = prompt(
        "MENU QUẢN LÝ SINH VIÊN\n" +
        "1. Nhập danh sách sinh viên\n" +
        "2. Hiển thị danh sách sinh viên\n" +
        "3. Tìm sinh viên theo tên\n" +
        "4. Xóa sinh viên theo tên\n" +
        "5. Thoát\n" +
        "Nhập lựa chọn của bạn:"
    );

    switch (choice) {
        case "1":
            let n = Number(prompt("Nhập số lượng sinh viên:"));

            for (let i = 0; i < n; i++) {
                let name = prompt("Nhập tên đầy đủ sinh viên thứ " + (i + 1) + ":");
                students.push(name);
            }

            alert("Đã nhập xong danh sách sinh viên!");
            break;

        case "2":
            if (students.length === 0) {
                alert("Danh sách sinh viên đang trống!");
            } else {
                let list = "DANH SÁCH SINH VIÊN:\n";
                for (let i = 0; i < students.length; i++) {
                    list += (i + 1) + ". " + students[i] + "\n";
                }
                alert(list);
            }
            break;

        case "3":
            let findName = prompt("Nhập tên sinh viên cần tìm:");
            let found = false;

            for (let i = 0; i < students.length; i++) {
                if (students[i] === findName) {
                    alert("Đã tìm thấy sinh viên: " + students[i]);
                    found = true;
                    break;
                }
            }

            if (!found) {
                alert("Sinh viên không có trong danh sách!");
            }
            break;

        case "4":
            let deleteName = prompt("Nhập tên sinh viên cần xóa:");
            let deleted = false;

            for (let i = 0; i < students.length; i++) {
                if (students[i] === deleteName) {
                    students.splice(i, 1);
                    alert("Đã xóa sinh viên: " + deleteName);
                    deleted = true;
                    break;
                }
            }

            if (!deleted) {
                alert("Không tìm thấy sinh viên để xóa!");
            }
            break;

        case "5":
            alert("Thoát chương trình quản lý sinh viên!");
            break;

        default:
            alert("Lựa chọn không hợp lệ, vui lòng nhập lại!");
    }

} while (choice !== "5");