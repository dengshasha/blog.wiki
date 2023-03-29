
## 实现promiseAll()方法
1. 返回值依然是一个promise
2. 所有promise返回resolve, promiseAll返回resolve, 且输出结果的顺序是输入的promise顺序
3. 任何一个promise返回reject, promiseAll返回reject

调用示例（有可能面试官不会提供调用示例，需要你自己编写）
```
const promiseList1 = [
    Promise.resolve(1),
    Promise.resolve(2),
    new Promise(resolve => {
        setTimeout(() => {
            resolve(3)
        }, 200)
    }),
    Promise.resolve('done'),
]

const promiseList2 = [
    Promise.resolve(1),
    Promise.reject('error')
]
promiseAll(promiseList1).then(console.log) // [1,2,3,'done']
promiseAll(promiseList2).then(console.log) // UnhandledPromiseRejectionWarning: error
```
代码实现
```
function promiseAll(promiseList) {
    let outputs = []
    let counter = 0
    return new Promise((resolve, reject) => {
        promiseList.forEach((promise, index) => {
            promise.then(res => {
                outputs[index] = res
                counter++
                if(counter === promiseList.length) {
                    resolve(outputs)
                }
            }).catch(reject)
        });
    })
}
```
## 实现deepEquals()方法
1. 基本类型数据，类型相同+值相同则视作相等
2. object类型，其包含的所有子object（如果有），也要类型+值相同才视作相等
3. 不考虑函数类型

> 面试小技巧
> 1. 先考虑最简单的情况，比如该题，先考虑基本类型的判断，同时在基本类型中，考虑有无特殊情况需要特殊处理。
> 2. 在完成一种情况的代码编写后，可以先运行此部分的测试用例，这会让面试官更专注于你的思路，并对你产生认同。

