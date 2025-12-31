//function parameters
//
function checkEvenOdd(num){
    if (num%2==0){
        console.log("it is even num")
    }else{
        console.log("it is odd num")
    }

}

checkEvenOdd(12)
checkEvenOdd(51)
checkEvenOdd(34)
checkEvenOdd(75)

//Reversfunction calling/argument

function revNumber(num){
    let revnum=0
    while(num!=0){
        let ld=num%10
        revnum=revnum*10+ld
        num=Math.floor(num/10)

    }

    console.log(revnum)
}
for (let i=1;i<=9;i++){    
    revNumber(i)
}