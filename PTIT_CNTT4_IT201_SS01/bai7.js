function getNumber(...args){
    const result = args.map(arr => {
        return arr.reduce((sum, n) => sum + n,0);
    });
    return result;
}
const s = getNumber([1,2,3], [4,5], [10]);
console.log(s);
