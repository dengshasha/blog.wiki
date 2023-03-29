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

const promiseList1 = [
    promise.resolve(1),
    promise.resolve(2),
    setTimeout(() => {
        promise.resolve(3)
    }, 200),
    promise.resolve('done'),
]

const promiseList2 = [
    promise.resolve(1),
    promise.reject('error')
]

promiseAll(promiseList1).then(console.log)
promiseAll(promiseList2).then(console.log)
