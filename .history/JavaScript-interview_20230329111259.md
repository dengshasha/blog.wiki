
## 实现promiseAll()方法

1. 所有promise返回resolve, promiseAll返回resolve, 且输出结果的顺序是输入的promise顺序
2. 任何一个promise返回reject, promiseAll返回reject
```
function promiseAll(promises) {
    promises.forEach
}
```