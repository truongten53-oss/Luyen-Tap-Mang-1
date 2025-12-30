let arr = [5, 12, 7, 9, 3, 20, 15, 1, 8, 10];
for (let i = 0; i < arr.length - 1; i++) {
    for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] < arr[j]) {
            let temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }
}
document.write("Mảng sau khi sắp xếp giảm dần:<br>");
document.write(arr.join(", "));