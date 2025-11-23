class Person {
    getSleeping(){
        console.log('I slleep 8 hour')
    }
}

class Businessman extends Person{
    getSleeping() {
        console.log('I sleep 12 hour')
    }
}

class Developer extends Person{
    getSleeping() {
         console.log('I sleep 4 hour')
    }
}

const getSleepingHour = (param:Person) =>{
    param.getSleeping()
}

const instance11 = new Person()
const instance12 = new Businessman()
const instance13 = new Developer()
getSleepingHour(instance11)
getSleepingHour(instance12)

class shap {
    getArea():number {
        return 0
    }
}

class Circle extends shap {
    
    radius : number;
    constructor(radius:number){
        super()
      this.radius = radius
    }

    getArea():number{
        return Math.PI * this.radius * this.radius
    }
}

class Reactangle extends shap{
    height:number;
    weight:number;

    constructor(height:number,weight:number){
        super()
        this.height = height
        this.weight = weight
    }
    getArea():number{
        return this.height * this.weight 
    }
}
const instance14 = new shap()
const instance15 = new Circle(10)
const instance16 = new Reactangle(10,20)

const getCircle = (param:shap) =>{
    param.getArea()
}
//smae mathod different behaviour