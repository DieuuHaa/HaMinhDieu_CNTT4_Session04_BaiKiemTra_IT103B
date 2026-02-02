let n = prompt ("Nhập các số tự nhiên từ 1 - 50");
for ( let i, i<n; i++){
if (n % 3==0){
    console.log(`Fizz`);
} else if (n % 5 == 0){
    console.log(`Buzz`);
} else if (n % 3 == 0 && n % 5 == 0){
    console.log(`FizzBuzz`);
} else {
    console.log(`Số n là số ${n}`);
}
}
let tong;
for (let i = 0; i<n ;i++){
    if (n % 3 == 0 && n % 5 !=0){
        tong += n;
    }
    console.log(`Tổng các số chia hết cho 3 nhưng không chia hết cho 5 là ${tong}`);
}
