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

promiseAll(promiseList1).then(console.log)
promiseAll(promiseList2).then(console.log)
