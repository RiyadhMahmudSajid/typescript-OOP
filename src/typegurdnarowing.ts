// type guard
// in type

// const add = <v,x>(num1:v,num2:x) =>{
//     return num1.toString() + num2.toString()
// }
// const result = add ("2","4")
// console.log(result)

// typrgard
const add = (num1:number|string, num2:number|string) =>{
    if(typeof num1 === 'number' && typeof num2 === 'number'){
        return num1 + num2
    }
    else{
        return num1.toString() + num2.toString  
    }
}

// ingard

type NormalUser = {
    name:string;
}
 type AdminUser = {
    name:string;
    role:"Admin"
 }
 const getUserInfo = (user:NormalUser | AdminUser)=>{
    if("role" in user){

        console.log(`This ${user.name} ${user.role}`)
    }
    else{
        console.log(`${user.name}`)
    }
 }
 getUserInfo({name: "Normal"})

