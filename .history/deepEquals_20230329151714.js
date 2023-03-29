function deepEquals(a,b) {
    if (typeof a !== typeof b) return false;
    // basic type
    if(typeof a !== 'object' && typeof b !== 'object') {
        if (isNaN(a) && typeof a === 'number' && isNaN(b) && typeof b === 'number') return true
        return a === b;
    }
    // reference type
    const typeA = getType(a), typeB = getType(b)
    if (typeA === 'array') {
        if(a.length !== b.length) return false
        for(let i = 0; i < a.length; i++) {
            if(!deepEquals(a[i], b[i])) return false
        }
        return true;
    } else if(typeA === 'object') {
        const keysA = Object.keys(a), keysB = Object.keys(b)
        if(keysA.length !== keysB.length) return false
        for(let i = 0; i < keysA.length; i++) {
            if(!deepEquals(a[keysA[i]], b[keysA[i]])) return false
        }
        return true
    } else if(typeA === 'date') {
        return a.toString() === b.toString()
    }
    
}

function getType(value) {
    const type = Object.prototype.toString.call(value)
    return type.slice(8).toLowerCase()
}

deepEquals(NaN, NaN) // true
deepEquals(NaN, 'NaN') // false
deepEquals(0, '0') // false
deepEquals([], []) // true
deepEquals({}, {}) // true
deepEquals({a: 1}, {a: 1}) // true

