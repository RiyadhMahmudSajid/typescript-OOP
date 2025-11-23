class Parent {
    name: string;//common
   age: number;//common
   address: string//common
constructor(name: string, age: number, address: string){
    this.name = name;
    this.age = age;
    this.address = address;

}
getSleep(numOfNumber: number){
    console.log(`${this.name} ${numOfNumber}`) // common
}
}




class Student extends Parent {

}
const student1 = new Student('mr k', 15, 'dohar')
student1

class Teacher extends Parent{

    designation: string//uncommon
    constructor(name: string, age: number, address: string,designation: string) {
        super(name, age, address,)
        this.designation = designation
    }

    takeClass(numOfHour: number) {
        console.log(`${this.name} ${numOfHour} ato ghonta class nai`)//uncommon
    }
}

const teacher1 = new Teacher('Salat', 45, 'Dhake', 'professor')
teacher1.takeClass(15)
