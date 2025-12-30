let arr = [1, 2, 3, 4, 5];
let first = 0;
let last = arr.length - 1;
while (first < last) {
    let temp = arr[first];
    arr[first] = arr[last];
    arr[last] = temp;

    first++;
    last--;
}
document.write("Mảng sau khi đảo: " + arr);