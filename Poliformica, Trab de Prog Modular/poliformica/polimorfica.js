export function pop(a){
    let result;
    if(typeof a == "number"){
        if(isNaN(a) || !Number.isInteger(a)){
            return null;
        }
        let str = a.toString();
        if(str.length === 1){
            return null;
        }
        result = str.substring(0, str.length - 1);
        return Number(result);
    }

    if(typeof a == "string"){
        if(a === null){
            return null;
        }
        if(a.length === 1){
            return null; 
        }
        result = a.substring(0, a.length - 1);
        return String(result);
    }

    if(Array.isArray(a)){
        if(a.length === 0 || a.length === 1){
            return null;
        }
        result = a.slice(0, -1);
        return result;
    }

    if(typeof a == "boolean"){
        return a; 
    }
}

export function middle(a){
    if(typeof a == "number"){
        let str = a.toString();
        let mid = Math.floor(str.length / 2);
        let str1, str2;
        if(str.length % 2 !== 0){
            str1 = str.substring(0, mid);
            str2 = str.substring(mid + 1);
        } else {
            str1 = str.substring(0, mid - 1);
            str2 = str.substring(mid + 1);
        }
        return Number(str1 + str2);
    }

    if(typeof a == "string"){
        if(a.length == 0 || a.length == 1){
            return null;
        }
        let mid = Math.floor(a.length / 2);
        let str1, str2;
        if(a.length % 2 !== 0){
            str1 = a.substring(0, mid);
            str2 = a.substring(mid + 1);
        } else {
            str1 = a.substring(0, mid - 1);
            str2 = a.substring(mid + 1);
        }
        return str1 + str2;
    }

    if(Array.isArray(a)){
        if(a.length === 0 || a.length === 1){
            return null;
        }
        let mid = Math.floor(a.length / 2);
        if(a.length % 2 !== 0){
            return [...a.slice(0, mid), ...a.slice(mid + 1)];
        } else {
            return [...a.slice(0, mid - 1), ...a.slice(mid + 1)];
        }
    }

    if(typeof a == "boolean"){
        return a;
    }
}


export function next(a){
    let indice = 2;
    let nxt = indice + 1;

    if(typeof a == "number"){
        let str = a.toString();
        if(a < 0 || nxt >= str.length){
            return a;
        }
        let str1 = str.substring(0, nxt);
        let str2 = str.substring(nxt + 1);
        return Number(str1 + str2);
    }

    if(typeof a == "string"){
        if(a.length == 0 || a == null){
            return null;
        }
        if(a < 0 || nxt >= a.length){
            return a;
        }
        let str1 = a.substring(0, nxt);
        let str2 = a.substring(nxt + 1);
        return str1 + str2;
    }

    if(Array.isArray(a)){
        if(a.length == 0 || a == null){
            return null;
        }
        if(a < 0 || nxt >= a.length){
            return a;
        }
        return [... a.slice(0, nxt), ... a.slice(nxt + 1)];
    }

    if(typeof a == "boolean"){
        return a;
    }
}
