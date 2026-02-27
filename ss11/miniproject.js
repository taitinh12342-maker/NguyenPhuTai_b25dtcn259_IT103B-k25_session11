let products=[  
    {id:"P01",name:"Laptop MacBook Pro M3",price:2000,category:"laptop",inStock:true},
    {id:"P02",name:"chuột không dây Logitech",price:45,category:"phụ kiện",inStock:true},
    {id:"P03",name:"bàn phím cơ Keychron",price:95,category:"phụ kiện",inStock:false},
    {id:"P04",name:"màn hình Dell UltraSharp",price:450,category:"màn hình",inStock:true},
    {id:"P05",name:"Tai nghe Sony Wh-1000XM5",price:350,category:"phụ kiện",inStock:true}
]
function findProductById(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        console.log(product);
    } else {  
      console.log("Không tìm thấy sản phẩm");
    }   
}
function validateProductPrices() {
    const allPricesValid = products.every(p => p.price > 0);
    if (allPricesValid) {
        console.log("Dữ liệu bảng giá hợp lệ");
    } else {        console.log("Phát hiện sản phẩm chưa cập nhật giá");
    }   
}
function createCatalogDisplay() {
    const catalogDisplay = products.map(p => {
        const stockStatus = p.inStock ? "Còn hàng" : "Hết hàng";
        return `${p.name} - Giá: $${p.price} | Trạng thái: ${stockStatus}`;
    });
    console.log(catalogDisplay);
}
findProductById("P03");
validateProductPrices();
createCatalogDisplay();


