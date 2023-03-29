function deepEquals(a,b) {
    if(a === b) return true;
    // basic type undefined | number | string | symbol | boolean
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

// console.log(deepEquals(NaN, NaN)) // true
// console.log(deepEquals(NaN, 'NaN')) // false
// console.log('true:', deepEquals(null, null)) // true
// console.log('false:', deepEquals(null, 'null')) // true
// console.log(deepEquals(0, '0')) // false
// console.log(deepEquals([], [])) // true
// console.log(deepEquals({}, {})) // true
// console.log(deepEquals([], {})) // true
// console.log(deepEquals({a: 1}, {a: 1})) // true
// console.log('true:', deepEquals({a: [1,2,{b:1}]}, {a: [1,2,{b:1}]})) // false
// console.log(deepEquals(new Date(0), new Date(0))) // true
// console.log(deepEquals(/a{1,5}/, /a{1,5}/)) // true
// console.log('true:', deepEquals(new Array(1000).fill('1'), new Array(1000).fill('1'))) // true

console.log('false:', deepEquals({a: undefined, b: 2}, {b:2, c: 3})) // true
