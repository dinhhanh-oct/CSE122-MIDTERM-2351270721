// Danh sách món: 0 = cà phê, 1 = matcha, 2 = tiramisu
let products = [
    { name: "Cà phê sữa đá", price: 35000 },
    { name: "Matcha Latte", price: 55000 },
    { name: "Bánh Tiramisu", price: 65000 }
];

let cart = [];

function formatMoney(number) {
    return number.toLocaleString("vi-VN") + " đ";
}

function addToCart(index) {
    let product = products[index];

    // có rồi thì tăng số lượng
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name === product.name) {
            cart[i].quantity++;
            showCart();
            return;
        }
    }

    // chưa có thì thêm mới
    cart.push({ name: product.name, price: product.price, quantity: 1 });
    showCart();
}

function increase(i) {
    cart[i].quantity++;
    showCart();
}

function decrease(i) {
    if (cart[i].quantity > 1) {
        cart[i].quantity--;
    }
    showCart();
}

function removeItem(i) {
    cart.splice(i, 1);
    showCart();
}

function clearCart() {
    cart = [];
    showCart();
}

function showCart() {
    let html = "";
    let total = 0;
    let count = 0;

    for (let i = 0; i < cart.length; i++) {
        let item = cart[i];
        let subtotal = item.price * item.quantity;
        total += subtotal;
        count += item.quantity;

        html += `<tr>
            <td>${item.name}</td>
            <td>${formatMoney(item.price)}</td>
            <td>
                <button onclick="decrease(${i})">-</button>
                ${item.quantity}
                <button onclick="increase(${i})">+</button>
            </td>
            <td>${formatMoney(subtotal)}</td>
            <td><button onclick="removeItem(${i})">Xóa</button></td>
        </tr>`;
    }

    if (cart.length === 0) {
        html = "<tr><td colspan='5'>Giỏ hàng đang trống</td></tr>";
    }

    document.getElementById("cart-body").innerHTML = html;
    document.getElementById("total").innerHTML = formatMoney(total);
    document.getElementById("cart-count").innerHTML = count;
}

function placeOrder(event) {
    event.preventDefault();

    let name = document.getElementById("fullname").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message");

    message.style.color = "red";

    if (name === "") {
        message.innerHTML = "Vui lòng nhập họ tên";
    } else if (!email.includes("@") || !email.includes(".")) {
        message.innerHTML = "Email không hợp lệ";
    } else if (!/^[0-9]{10}$/.test(phone)) {
        message.innerHTML = "Số điện thoại phải có đúng 10 chữ số";
    } else if (cart.length === 0) {
        message.innerHTML = "Giỏ hàng đang trống";
    } else {
        message.style.color = "green";
        message.innerHTML = "Đặt hàng thành công!";
    }
}

showCart();
