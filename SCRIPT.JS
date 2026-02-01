let numbers = [];
let choice;

// 1. Khai báo các hàm xử lý
// Hàm tính trung bình
const tinhTrungBinh = (arr) => {
    if (arr.length === 0) return 0;
    let tong = 0;
    arr.forEach(num => tong += num);
    return tong / arr.length;
};

// Hàm tìm số chẵn lớn nhất
const timChanLonNhat = (arr) => {
    let chan = arr.filter(num => num % 2 === 0);
    if (chan.length === 0) return "Không có số chẵn";
    return Math.max(...chan);
};

// Hàm tìm số lẻ nhỏ nhất
const timLeNhoNhat = (arr) => {
    let le = arr.filter(num => num % 2 !== 0);
    if (le.length === 0) return "Không có số lẻ";
    return Math.min(...le);
};

// 2. Menu điều khiển
do {
    choice = +prompt(
        "--- MENU XỬ LÝ SỐ NGUYÊN ---\n" +
        "1. Nhập danh sách số nguyên\n" +
        "2. Tính trung bình các số\n" +
        "3. Tìm số chẵn lớn nhất\n" +
        "4. Tìm số lẻ nhỏ nhất\n" +
        "5. Thoát\n\n" +
        "Lựa chọn của bạn:"
    );

    switch (choice) {
        case 1: {
            let n = +prompt("Bạn muốn nhập bao nhiêu số?");
            numbers = []; // Reset mảng cũ
            for (let i = 0; i < n; i++) {
                let num = +prompt(`Nhập số thứ ${i + 1}:`);
                numbers.push(num);
            }
            console.log("Danh sách vừa nhập:", numbers);
            break;
        }

        case 2: {
            console.log("Trung bình cộng:", tinhTrungBinh(numbers).toFixed(2));
            break;
        }

        case 3: {
            console.log("Số chẵn lớn nhất:", timChanLonNhat(numbers));
            break;
        }

        case 4: {
            console.log("Số lẻ nhỏ nhất:", timLeNhoNhat(numbers));
            break;
        }

        case 5: {
            alert("Thoát chương trình!");
            break;
        }

        default:
            alert("Vui lòng chọn từ 1-5!");
            break;
    }
} while (choice !== 5);