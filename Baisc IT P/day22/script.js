// Write a  program to find sum of all natural numbers between 1 to n.

// 1-> sum
// 2-> range 1-n


// let sum=0
// let n=5
// for(let i=0;i<=n;i++){
      
//    sum=sum+i 
// }
// console.log(sum)



// Write a  program to find sum of all even numbers between 1 to n.
let n=10
let sumeven=0
for(let  i=1 ; i<=n ;i++)
{
       if(i%2==0)
       {
                 
        sumeven=sumeven+i
       }


}
console.log(sumeven);


// Write a  program to print all alphabets from a to z. – using while loop

// strings -> collection of char
     //    -> str follow the rule of indexing
//       01234
// let str="apple"

// console.log(str[0]);
// console.log(str[1]);
// console.log(str[2]);
// console.log(str[3]);
// console.log(str[4]);

//         0123456789               25
// let alpha="abcdefghijklmnopqrstuvwxyz1324598498151yu"
   
// console.log(alpha.length)

// for(let i=0;i<=alpha.length-1;i++)
// {
//     console.log(alpha[i])
// }



// Write a  program to print multiplication table of any number.
//  5X1=5
// 5X2=10


// conactination 
// number+number=number
//number+string=string
// string+string=string

console.log(2+2)
console.log("2"+2)
console.log("rushikesh"+" "+"moon")



// 5  x 1 = 5*1
// 5  x 2 = 5*2
// 5  x 3 = 5*3
// 5  x 4 = 5*4

let num=999
let end=100
for(let i=1;i<=end;i++){

    console.log( num + "x" + i + "=" + (num*i))
}
