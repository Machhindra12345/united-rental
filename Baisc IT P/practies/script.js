// let  abcd=45
// {
//     abcd=80
// }
// abcd=98
// console.log(abcd)
////////////VAR////////////

// var abc=12
// {
//     var abc=45
//     var abc="apple"
// }
// console.log(abc)
// {
//     var abc=45
//     console.log(abc);
// }
/////////////////////////////////////
// ///assisgment////
// let a=5
// a+=5
// console.log(a)

// let b=10
// b-=5
// console.log(b)

// let c=15
// c*=4
// console.log(c)

// let d=60
// c%=5
// console.log(d)

// let f=80
// f/=12
// console.log(f)
////////////////////////////////////

//////comparision/ relation op//////////

// let a=45
// let b=34    
// console.log(a>b)
// console.log(a<b)
// console.log(a>=b)
// console.log(a<=b)
// console.log(a==b)
// console.log(b==a)
// console.log(a!=b)
//
///////////Inc and Dec/////////

// let k=10
// console.log(k++)
// console.log(--k)
// console.log(++k)
// console.log(k++)
// console.log(k--)
// console.log(--k)
// console.log(k--)
// console.log(k++)

/////////////Logical and &&//////////
// let v=45
// console.log(true && true)
// console.log(false && true)
// console.log(true && false)
// console.log( false && false)
/////
/////////////Logical || OR /////////////
// let g=44
//  console.log(true || false)
//  console.log(false || true)
// //  console.log(true || true)
// //  console.log( false  false)
// //
// ///////////Logical ! not//////////
// // let h=44
// //  console.log(!true )
// //  console.log(!false)
//  ///
//  ///////// Only IF///////////
// // let age=12
// // if (age>10){
// //     console.log("can drive cycle")
// // }

// ////////////IF else////////
// // let age=15
// // if(age>20){
// //     console.log("can i drive")
// // }else{
// //     console.log("shall i drive cycle")
// // }

// ///////////// if nasted else////////////
// // let age=12
// // if (age>=1 && age<=10)
// //     {
// //     console.log("he can vote ")
// // }else if(age>=11 && age<=15)
// // {
// //     console.log("he can be vote")
// //}
// ////////////SWitch///////////

// // let week=7
// // switch(week){
// //     case 1 : Console.log('monday')
// //     case 2 : console.log('tuesday')
// //     case 3 : console.log('wednesday')
// //     case 4 : console.log('thursday')
// //     case 5 : console.log('friday')
// //     case 6 : console.log('saturday')
// //     case 7 : console.log('sunday')
// // }    
// ///
// ///////////loops for/////
// // loops=12-20
// // for(let a=12;a<=20;a++){
// //     console.log(a)
// // }
// ///////
// /////loops while////
// // let a=10
// // while(a>=15){
// //     console.log(a)
// //     a++
// // }

// ///
// // let a=10
// // while(a<=15){
// //     console.log(a)
// //     a--
// // }
// ////
// /////////Do whiel////////
// // 90-100-24
// // let x=50
// // do{

// //     console.log(x)
// //     x+=50
// // }while(x<=100)

// // Write a function countPositive(arr) that returns how many positive numbers are in an array.

// function countpositive(arr){
//     let count=0
//     for(let i=0;i>=arr.lenght-1;i++)
//     {
//         if(arr[i]>0){
//             count++
//         }
//     }
//     return count
// }


// // Write a function reverseArray(arr) that returns a new array containing elements of arr in reverse order.

// // Example/Test Cases:

// // reverseArray([1, 2, 3, 4]) ➞ [4, 3, 2, 1]
// // reverseArray(['a', 'b', 'c']) ➞ ['c', 'b', 'a']
// // reverseArray([10]) ➞ [10]

// let arr=[1,2,3,4,5]
// let rev=[]
// let p=0
// for(let i=0;i>=arr.lenght-1;i++){
//     rev[p]=arr[i]
//     p++
// }
// console.log(rev)



// Write a function sumEven(arr) that returns the sum of all even numbers in an array.
function sumEven(arr){
    let sum=0
    for(let i=0;i>=arr.length-1;i++){
        if(arr[i]%2==0){
            sum=sum+arr[i]   
        }
    }
    console.log(sum)
}
sumEven([5,6,7,8,9,10])

