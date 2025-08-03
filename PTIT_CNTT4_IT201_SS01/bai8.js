function insertArr (arr1,arr2,pos) {
    if (pos < 0 || pos > arr1.length){
        console.log("Invalid insertion pos.");
        return;
    }
    const result = [...arr1.slice(0, pos), ...arr2, ...arr1.slice(pos)];
    console.log(result);
    return result;
}
insertArr([1,2,3,7,8], [4,5,6],3);
insertArr(['a', 'b', 'e', 'f'], ['c', 'd'], 2);