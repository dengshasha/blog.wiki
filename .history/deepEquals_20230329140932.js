function deepEquals(a,b) {
    const typeA = getType(a), typeB = getType(b)
    if (typeA !== typeB) return false;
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
    } else {
        return a === b;
    }
    
}

function getType(value) {
    const type = Object.prototype.toString.call(value)
    return type.slice(8).toLowerCase()
}