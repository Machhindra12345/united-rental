let num=12233445566756
let  obj={}
while(num>0){
    let ld=num%10
    if (obj[ld]==undefined)
        {
        obj[ld]=1
    }else{
        let count=obj[ld]
        count++
        obj[ld]=count
    }
    num=Math.floor(num/10)
}
console.log(obj)


