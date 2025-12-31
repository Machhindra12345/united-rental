// let abc={
//     name:"rohti"
//     age: 24
//     address:"nagpur"
//     mob:8696978798
// }
// abc["name"]="manoj"

// make an empty obj and enter 5 details and print it template leterily?///

let abc={
    name:"rohit",
    age:42,
    address:"amravati",
    mobile:989898976
     
}
abc["name"]="sanket"
abc["bloodgroup"]="B+ve"

console.log(abc.name)
console.log(abc.age)
console.log(abc.address)
console.log(abc.mobile)
console.log(abc.bloodgroup)
console.log (abc)
///


let per={
    Fname:"rajesh",
    age: 25,
    city:"badnera",
    mobile:87439857894,
    printkaro(ditails){
        console.log(this)
    },
    addkaro(a,b){
        console.log(a+b)
    },
    printdetails(){
        console.log(`name of the student is ${this.Fname} age of the student is ${this.age}person live in ${this.city} mobile number of person is ${this.moible}`)
    }
}
per.printkaro("this is majic of objects")

per.addkaro(10,15)
per.addkaro(259 ,45)

per.printdetials()


console.log(this)
