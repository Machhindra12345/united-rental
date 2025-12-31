// function revNum(num){
//     let rev=0
//     while(num!=0){
//         let ld=num%=0
//         rev=rev*10+ld
//         num=Math.floor(num/10)

//     }
//     return rev
// }


// console.log(revNum(1233))
// console.log(revNum(4321))

 
// let num=121
// if(num==revNum(num)){
//     console.log("it is palendron")
// }else{
//     console.log("it is not palendron")
// }
// ///


function revNum(num){
    let rev=0
    while(num!=0){
        let ld=num%=0
        rev=rev*10+ld
        num=Math.floor(num/10)
    }
    return rev
}

console.log(revNum(1234))
console.log(revNum(4321))
