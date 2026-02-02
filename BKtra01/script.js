let n = prompt ("Mời nhập số nguyên n: ");

if(n % 2 ==0){
    alert( `Số ${n} là số chẵn`);
} else {
    alert (`Số ${n} la số lẻ`);
}

if (n > 0){
    alert (`n là số dương`);
} else if (n<0){
    alert( `n là số âm`);
} else {
    alert (`n bằng 0`);
}

if (n>0){
    do{
        alert( `Dãy số từ 1 đến n là: ${n}`);
    }while (n>0);
} else {
    alert ("Giá trị n không hợp lêk để tạo dãy số");
}