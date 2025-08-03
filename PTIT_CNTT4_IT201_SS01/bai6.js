function nguoidung(name,age = 18, role = "user") {
    return {name, age, role};
}

const n1 = nguoidung("Minh", 25, "admin");
console.log(n1);
const n2 = nguoidung("Linh");
console.log(n2);
const n3 = nguoidung("An", 40);
console.log(n3);


