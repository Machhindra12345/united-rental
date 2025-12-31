// array-> arrays are the variable or data s that sore the data in a consicutive memory location . index of arr always starts from zero
//         0    1  2  3 4  5  6  7
let arr=["abc",14,65,87,4,159,65,1]

console.log(arr)
console.log(arr[0])
console.log(arr[1]);
console.log(arr[2])
console.log(arr[3]);

console.log(arr.length-1);

for(let i=0;i<=arr.length;i++)
{
    console.log(arr[i])
}

// insert elements into an array

//        0  1  2  3  4  5  
let num=[11,22,33,44,55,66] 

num[6]=77
num[7]=88
num[2]=99
num[10]=100
num[0]=312
console.log(num);

//       0123
let str="abcd"
str[1]="k"
console.log(str)



// methods of an array 

// .length->length of an arr
// push() -> it will insert the ele from end of an arr
//  pop() -> it will remove the the lement from end of an arr
let bag=[]
bag.push(12)
bag.push(31)
bag.push(11)
bag.push(15)
console.log(bag)
bag.pop()
bag.pop()
bag.pop()
bag.pop()
console.log(bag)
// shift()-> it will remobve the element from start of an arr
// unshift()-> it will insert the elemnt from start of arr

let alpha=[]
alpha.unshift(45)
alpha.unshift(77)
alpha.push(66)
alpha.unshift(789)
console.log(alpha)
alpha.shift()
alpha.shift()
alpha.shift()
console.log(alpha);

