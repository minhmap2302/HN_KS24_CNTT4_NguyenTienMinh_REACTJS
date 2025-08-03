function chanle(so) {
    const n = Number(so);
    if (isNaN(n)) {
        return "giá trị nhập vào không phải là số";
    }
    return n % 2 == 0 ? `Số ${n} là số chẵn`: `Số ${n} là số lẻ.`;
}
const m = prompt("Nhap mot so bat ki: ");
const ketqua = chanle(m);
console.log(ketqua);
