///////////////// Problem - 01 //////////////
const filterEvenNumbers = ( numbers: number[] ) => {
    return numbers.filter(number => number % 2 == 0)
}

///////////////// Problem - 02 //////////////
const reverseString  = (string : string) => {
    return string.split("").reverse().join("")
}

///////////////// Problem - 03 //////////////
type StringOrNumber = string | number

const checkType = (type: StringOrNumber) => {
    if(typeof type === "string") return "String"
    return "Number"
}

///////////////// Problem - 04 //////////////
const getProperty =<T> (object: T, key: keyof T) => {
    return object[key]
}

///////////////// Problem - 05 //////////////
interface Book {
    title:string
    author:string
    publishedYear: number
}

const toggleReadStatus = ( book : Book ) => {
    return {
        ...book, isRead: true
    }
}

///////////////// Problem - 06 //////////////
class Person {
    name:string
    age:number

    constructor(name:string, age:number){
        this.name = name
        this.age = age
    }
}

class Student extends Person {
      grade:string
      
      constructor(name:string, age:number, grade:string){
        super(name,age)
        this.grade = grade
      }

      getDetails(): string {
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`
      }
}

const student1 = new Student("Sowrov", 21, "A+");
console.log(student1.getDetails());
 


///////////////// Problem - 07 //////////////
const getIntersection = ( numbers1: number[], numbers2 :number[] ) => {
    return numbers1.filter(number => numbers2.includes(number))
}



