class BankAccount {
    readonly userId:number;
    userName:string;
    protected userBalance:number;
    // private userBalance:number;
    userCost:number;
    constructor(userId:number,userName:string,userBalance:number,userCost:number)
    {
        this.userId = userId;
        this.userName = userName;
        this.userBalance = userBalance;
        this.userCost= userCost
    }
    // sum(balance:number){
    //     this.userBalance = this.userBalance + balance
    // }
    private sum(balance:number){
        this.userBalance = this.userBalance + balance
    }
    callHidden (balance:number){
        this.sum(balance)
    }
    set addUserCost (cost:number){
        this.userCost = this.userCost + cost
    }
    get getCost(){
        return this.userCost
    }
    

}
const meAccount = new BankAccount(111,'lable',20,20)
// meAccount.sum(20)
meAccount.addUserCost = 20
console.log(meAccount.getCost)
class StudentAccount extends BankAccount{
    test(){
        this.userBalance = this.userBalance + 20
    }
}