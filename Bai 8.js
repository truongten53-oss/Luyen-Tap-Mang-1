let number = [1,2,3,4,5,6,7,8,9,10];

let v = parseInt(prompt("Nhập số v"));

let found = false;

for (i = 0 ; i < number.length; i++) {
    if (number[i] === v ) {
        found = true;
        break;
    }
}
if (found !== -1) {

    for (let i = found; i < number.length - 1; i++) {
        number[i] = number[i + 1];
    }

    number[number.length - 1] = 0;

    document.write("Mảng sau khi xóa V:<br>");
    document.write(number.join(", "));
} else {
    document.write("V không tồn tại trong mảng");
}