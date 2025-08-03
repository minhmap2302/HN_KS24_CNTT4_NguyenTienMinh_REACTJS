function mergeArr(arr1,arr2) {
    let i = 0;
    let j = 0;
    let result = [];
    while (i < arr1.length && j < arr2.length) {
        if (arr1[i] < arr2[j]){
            result.push(arr1[i]);
            i++;
        } else {
            result.push(arr2[j]);
            j++;
        }
    }
    if (i < arr1.length) {
        for (; i < arr1.length;i++){
            result.push(arr1[i]);
        }
    }
    if (j < arr2.length){
        for (; i < arr2.length;j++){
            result.push(arr2[j]);
        }
    }
    return result;
}
let a = [1,2,3,4,7,9];
let b = [5,6,8];
console.log("Mảng đã hợp nhất: ", mergeArr(a,b));
