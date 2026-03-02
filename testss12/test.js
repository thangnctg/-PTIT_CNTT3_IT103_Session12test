let products = [
{ id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true },
{ id: "P02", name: "Chuột không dây Logitech", price: 45, category: "Phụ kiện", inStock: true },
{ id: "P03", name: "Bàn phím cơ Keychron", price: 95, category: "Phụ kiện", inStock: false },
{ id: "P04", name: "Màn hình Dell UltraSharp", price: 450, category: "Man hinh", inStock: true },
{ id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phụ kiện", inStock: true }
]


function xulyhangton(danhsach) {
    let hangcon = danhsach.filter(function(i) {
    return i.inStock == true;
});

let sapxep = hangcon.sort(function(a, b) {
return b.price- a.price;
});
return sapxep;
}

console.log("danh sach san pham uu tien:");
console.log(xulyhangton(products));

function laytenphukien(danhsach) {
let phukien = danhsach.filter(function(p) {
return p.category == "Phụ kiện";
});
let ketqua = phukien.map(function(p) {
return p.name;
});
return ketqua;
}
console.log("danh sách tên các phụ kiện là");
console.log(laytenphukien(products));


function tinhluutru(danhsach) {
let hangtrongkho = danhsach.filter(function(x) {
return x.inStock == true;
});
let tongtien = 0;
for (let i = 0; i < hangtrongkho.length; i++) {
tongtien = tongtien + hangtrongkho[i].price;
}
return tongtien;
}

console.log("tong gia tri tai san:");
console.log(tinhlyutru(products));