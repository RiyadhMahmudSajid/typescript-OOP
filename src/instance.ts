class Person {
    name: string
    constructor(name: string) {
        this.name = name;
    }
    getSleep(numefhour: number) {
        console.log(`${this.name} ${numefhour} gonta ghumai`)
    }
}

class Student extends Person {

    constructor(name: string) {
        super(name)
    }
    doStudy(numefhour: number) {
        console.log(`${this.name} ${numefhour}`)
    }
}

class Teacher extends Person {
    constructor(name: string) {
        super(name)
    }
    takeClass(numefhour: number) {
        console.log(`${this.name} ${numefhour}`)
    }
}

const isTeacher = (user:Person)=>{
    return user instanceof Teacher
}

const getUserInf = (user:Person) =>{
    if(user instanceof Student){
        user.doStudy(15)
    }
    else if(isTeacher(user)){
        user.takeClass(15)
    } else{
        user.getSleep(15)
    }

}
const student1 = new Student("Mr. student")
const teacher = new Teacher("Mr Ra")
getUserInf(student1)