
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

代码实现

```
function deepEquals(a,b) {
    if(a === b) return true;
    // undefined | number | string | symbol | boolean
    if(typeof a !== 'object' && typeof b !== 'object') {
        if (isNaN(a) && typeof a === 'number' && isNaN(b) && typeof b === 'number') return true
        return a === b;
    }
    
    const typeA = getType(a), typeB = getType(b)
    // getType(null) -> null
    if(typeA !== typeB) return false;
    if (typeA === 'array') {
        if(a.length !== b.length) return false
        for(let i = 0; i < a.length; i++) {
            if(!deepEquals(a[i], b[i])) return false
        }
        return true;
    }
    // null 不会进入这里，所以不需要特殊处理
    if(typeA === 'object') {
        const keysA = Object.keys(a), keysB = Object.keys(b)
        // 条件2的反例：deepEquals({a: undefined, b: 2}, {b:2, c: 3})
        if(keysA.length !== keysB.length || !deepEquals(keysA, keysB)) return false
        for(let i = 0; i < keysA.length; i++) {
            if(!deepEquals(a[keysA[i]], b[keysA[i]])) return false
        }
        return true
    }
    if(typeA === 'date' || typeA === 'regexp') {
        return a.toString() === b.toString()
    }
    // deepEquals(null, null) or deepEquals(fn1, fn2)
    return true;
}

function getType(value) {
    const type = Object.prototype.toString.call(value)
    return type.slice(8, -1).toLowerCase()
}
```

测试用例
```
console.log(deepEquals(NaN, NaN)) // true
console.log(deepEquals(NaN, 'NaN')) // false
console.log('true:', deepEquals(null, null)) // true
console.log('false:', deepEquals(null, 'null')) // true
console.log(deepEquals(0, '0')) // false
console.log(deepEquals([], [])) // true
console.log(deepEquals({}, {})) // true
console.log(deepEquals([], {})) // true
console.log(deepEquals({a: 1}, {a: 1})) // true
console.log('true:', deepEquals({a: [1,2,{b:1}]}, {a: [1,2,{b:1}]})) // false
console.log(deepEquals(new Date(0), new Date(0))) // true
console.log(deepEquals(/a{1,5}/, /a{1,5}/)) // true
console.log('true:', deepEquals(new Array(1000).fill('1'), new Array(1000).fill('1'))) // true

console.log('false:', deepEquals({a: undefined, b: 2}, {b:2, c: 3})) // true
```

