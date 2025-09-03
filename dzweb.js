//dz find sum of even number;

// let number=+(prompt());
let number = 1234567;
let res = sumEvenDigits(number);
console.log(res);




function sumEvenDigits(num) {
    //TODO - sum of even digits;
    let sumEven = 0;
    while (num !== 0){
        let digits = num%10;
        if (digits % 2 === 0){
            sumEven += digits;
        }
        num=Math.floor(num/10);
    }
    return sumEven;
}