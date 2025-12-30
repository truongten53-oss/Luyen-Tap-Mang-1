let number = [1,2,3,4,5,6,7,8,9,10,11,12,13];
let max = number[0];
for (let i = 1; i <number.length; i++) {
    if (number[i] > max) {
        max = number[i];
    }
}
document.write("Max = " + max);