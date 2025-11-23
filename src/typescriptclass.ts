// class Animal {
//     name:string;
//     species:string;
//     sound:string;
//     constructor(name:string,species:string,sound:string){
//             this.name = name;
//             this.species = species;
//             this.sound = sound
//     }
//     makeSound(){
//         console.log(`${this.name}`)
//     }

// }
// jehitp bar bar property define korte hoise ata sundor na tai 
// type script a publlic babohar kora hoy
class Animal {
    // name:string;
    // species:string;
    // sound:string;
    constructor(public name:string,public species:string,public sound:string){
            this.name = name;
            this.species = species;
            this.sound = sound
    }
    makeSound(){
        console.log(`${this.name}`)
    }

}

const Dog = new Animal('pop','babaa','4lag')
const Cat = new Animal('cat','mama','7lag')
Cat.makeSound()
console.log(Dog.name)