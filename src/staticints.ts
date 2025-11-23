class Counter {
    static  count: number = 0
    increment(){
        return Counter.count = Counter.count + 1
    }
    static decrement(){
        return Counter.count = Counter.count - 1
    }
}
const instance1 = new Counter ();//instance1 akta memory te kaj
console.log(instance1.increment())
console.log(instance1.increment())

const instance2 = new Counter()
console.log(instance2.increment())

console.log(Counter.decrement())


// static mane akta memory ar vitor sob dhukano
// chaile increment decremont a static kora jai
// 