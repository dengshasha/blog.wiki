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