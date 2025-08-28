class Product{
    static count = 0;
    static allPrice = 0;
    constructor(id, name, price){
        this.name = name;
        this.id = id;
        this.price = price;
        Product.count++;
        Product.allPrice += this.price;
    }
    static productCount(){
        return Product.count
    }
    static totalPrice(){
        return Product.allPrice;
    }
}

class CareProduct extends Product{
    constructor(id, name, price, warrantyPeriod){
        super(id, name, price)
        this.warrantyPeriod = warrantyPeriod;
    }
    totalPrice(){
        let discountPercent = (6 - this.warrantyPeriod) * 10;
       const finalPrice = this.price - (this.price * discountPercent / 100);
       return finalPrice;
    }
}

let p1 = new Product(1, "Laptop", 1000);
let p2 = new Product(2, "Phone", 500);

console.log(Product.productCount())
console.log(Product.totalPrice())

let p3 = new CareProduct(2, "Phone", 500, 4);
console.log(p3.totalPrice())