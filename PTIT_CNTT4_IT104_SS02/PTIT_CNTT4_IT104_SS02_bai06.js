function checkEndString(longStr, shortStr) {
    return longStr.endsWith(shortStr);
}
console.log(checkEndString("Hello, World!", "Hello"));  
console.log(checkEndString("Hi there!", "there!"));   
console.log(checkEndString("JavaScript", "Script")); 
console.log(checkEndString("abcde", "de"));             
console.log(checkEndString("abcde", "abc"));   