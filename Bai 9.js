let a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let b = [11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
let c = [];

for (let i = 0; i < b.length; i++) {
    c.push(b[i]);
}

for (let i = 0; i < a.length; i++) {
    c.push(a[i]);
}

document.write("Mảng c sau khi nối:<br>");
document.write(c.join(", "));