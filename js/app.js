// Bài thi CSE122 – EX03 Bean & Brew

// Giỏ hàng khởi tạo rỗng. Mỗi phần tử: { id, name, price, image, qty }
const cart = [];

const cartBody = document.getElementById("cart-body");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");

// 35000 -> "35.000 đ"
function formatPrice(value) {
  return value.toLocaleString("vi-VN") + " đ";
}

function getTotal() {
  return cart.reduce(function (sum, item) {
    return sum + item.price * item.qty;
  }, 0);
}

function getCount() {
  return cart.reduce(function (sum, item) {
    return sum + item.qty;
  }, 0);
}

function createCell(text, className) {
  const td = document.createElement("td");
  if (className) td.className = className;
  if (text !== undefined) td.textContent = text;
  return td;
}

function createButton(text, action, id, label, className) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.textContent = text;
  button.dataset.action = action;
  button.dataset.id = id;
  button.setAttribute("aria-label", label);
  return button;
}

// Vẽ lại bảng giỏ hàng, tổng tiền và số lượng trên header
function renderCart() {
  cartBody.innerHTML = "";

  if (cart.length === 0) {
    const row = document.createElement("tr");
    const cell = createCell("Giỏ hàng đang trống.", "text-center text-muted py-4");
    cell.colSpan = 5;
    row.appendChild(cell);
    cartBody.appendChild(row);
  }

  cart.forEach(function (item) {
    const row = document.createElement("tr");

    // Cột Món: ảnh nhỏ + tên
    const nameCell = createCell();
    const thumb = document.createElement("img");
    thumb.src = item.image;
    thumb.alt = item.name;
    thumb.className = "cart-thumb";
    const name = document.createElement("span");
    name.className = "fw-bold";
    name.textContent = item.name;
    nameCell.append(thumb, name);

    // Cột Số lượng: − số +
    const qtyCell = createCell();
    const group = document.createElement("div");
    group.className = "qty-group";
    const minus = createButton("−", "dec", item.id, "Giảm số lượng " + item.name, "qty-btn");
    minus.disabled = item.qty <= 1; // số lượng ít nhất là 1
    const qty = document.createElement("span");
    qty.className = "qty-value";
    qty.textContent = item.qty;
    const plus = createButton("+", "inc", item.id, "Tăng số lượng " + item.name, "qty-btn");
    group.append(minus, qty, plus);
    qtyCell.appendChild(group);

    // Cột Xóa
    const removeCell = createCell();
    removeCell.appendChild(createButton("Xóa", "remove", item.id, "Xóa " + item.name, "btn-remove"));

    row.append(
      nameCell,
      createCell(formatPrice(item.price)),
      qtyCell,
      createCell(formatPrice(item.price * item.qty), "subtotal"),
      removeCell
    );
    cartBody.appendChild(row);
  });

  cartTotal.textContent = formatPrice(getTotal());
  cartCount.textContent = getCount();
}

// Thêm vào giỏ: trùng sản phẩm thì tăng số lượng
document.querySelectorAll(".add-to-cart").forEach(function (button) {
  button.addEventListener("click", function () {
    const id = button.dataset.id;
    const existing = cart.find(function (item) {
      return item.id === id;
    });

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: id,
        name: button.dataset.name,
        price: Number(button.dataset.price),
        image: button.dataset.image,
        qty: 1
      });
    }
    renderCart();
  });
});

// Nút +, −, Xóa trong bảng (một listener cho cả bảng)
cartBody.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const item = cart.find(function (i) {
    return i.id === button.dataset.id;
  });
  if (!item) return;

  if (button.dataset.action === "inc") {
    item.qty += 1;
  } else if (button.dataset.action === "dec" && item.qty > 1) {
    item.qty -= 1;
  } else if (button.dataset.action === "remove") {
    cart.splice(cart.indexOf(item), 1);
  }
  renderCart();
});

// Xóa toàn bộ giỏ
document.getElementById("clear-cart").addEventListener("click", function () {
  cart.length = 0;
  renderCart();
});

// ---------- Form đặt hàng ----------
const form = document.getElementById("checkout-form");
const message = document.getElementById("form-message");
const nameInput = document.getElementById("fullname");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");

function showMessage(type, text) {
  message.className = "alert alert-" + type + " mt-3 mb-0";
  message.textContent = text;
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // không gửi dữ liệu ra ngoài

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const phone = phoneInput.value.trim();

  const nameOk = name !== "";
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const phoneOk = /^\d{10}$/.test(phone);

  nameInput.classList.toggle("is-invalid", !nameOk);
  emailInput.classList.toggle("is-invalid", !emailOk);
  phoneInput.classList.toggle("is-invalid", !phoneOk);

  if (!nameOk || !emailOk || !phoneOk) {
    showMessage("danger", "Vui lòng kiểm tra lại thông tin đã nhập.");
    return;
  }
  if (cart.length === 0) {
    showMessage("warning", "Giỏ hàng đang trống, vui lòng chọn món trước khi đặt hàng.");
    return;
  }

  showMessage("success", "Đặt hàng thành công! Cảm ơn " + name + ", tổng đơn hàng: " + formatPrice(getTotal()) + ".");
  form.reset();
});

// Gõ lại thì bỏ viền đỏ của ô đó
[nameInput, emailInput, phoneInput].forEach(function (input) {
  input.addEventListener("input", function () {
    input.classList.remove("is-invalid");
  });
});

// Đổi mục menu đang chọn khi bấm
document.querySelectorAll(".main-nav .nav-link").forEach(function (link) {
  link.addEventListener("click", function () {
    document.querySelectorAll(".main-nav .nav-link").forEach(function (l) {
      l.classList.remove("active");
    });
    link.classList.add("active");
  });
});

renderCart();
