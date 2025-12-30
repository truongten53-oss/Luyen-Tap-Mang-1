let number = [1,2,3,4,5,6,7,8,9,10];

let v = parseInt(prompt("Nhập số v"));

let found = false;

for (i = 0 ; i < number.length; i++) {
    if (number[i] === v ) {
        found = true;
        break;
    }
}
if (found) {
    document.write("V có trong mảng");
} else {
    document.write("V không có trong mảng");
}
