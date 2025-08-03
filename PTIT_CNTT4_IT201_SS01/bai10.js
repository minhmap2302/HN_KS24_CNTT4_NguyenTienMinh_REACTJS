const word = (words) => {
    const map = new Map();
    words.forEach(word => {
        const key = [...word].sort().join('');
        map.set(key,[...(map.get(key)||[]),word]);
    });
    return [...map.values()]; 
};
const inp = ["eat", "tea", "tan", "ate", "nat", "bat"];
const out = word(inp);
console.log(out);
