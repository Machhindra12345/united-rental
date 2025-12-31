let num=1234
let ld=num%10
let fd=0
while(num!=0){
    fd=num%10
    num=Math.floor(num/10)
}


console.log("frist digit is"+fd)
console.log("last digit is"+ld)
//
//
