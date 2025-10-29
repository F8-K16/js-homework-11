class Cart {
  constructor(cartSelector, addBtnSelector) {
    this.cartEl = document.querySelector(cartSelector);
    this.addBtns = document.querySelectorAll(addBtnSelector);
    this.cartItems = JSON.parse(localStorage.getItem("cart")) ?? [];

    this.bindAddButtons();
    this.bindCartActions();
    this.renderCart();
  }

  renderCart() {
    if (this.cartItems.length === 0) {
      this.cartEl.innerHTML = `<p>Giỏ hàng không có sản phẩm</p>`;
      return;
    }

    const totalQty = this.cartItems.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = this.cartItems.reduce(
      (sum, item) => sum + item.qty * item.price,
      0
    );

    if (!this.cartEl.querySelector("table")) {
      this.cartEl.innerHTML = `
        <table border="1" cellpadding="10">
          <thead>
            <tr>
              <th>STT</th>
              <th>Tên sản phẩm</th>
              <th>Giá</th>
              <th>Số lượng</th>
              <th>Thành tiền</th>
              <th>Xóa</th>
            </tr>
          </thead>
          <tbody></tbody>
          <tfoot></tfoot>
        </table>
      `;
    }

    const tbody = this.cartEl.querySelector("tbody");
    tbody.innerHTML = this.cartItems
      .map(
        (item, index) =>
          `
            <tr>
            <td>${index + 1}</td>
            <td>${item.name}</td>
            <td>${item.price}</td>
            <td><input type="number" value="${
              item.qty
            }" min="0" class="qty-input" data-index="${index}"/></td>
            <td>${item.qty * item.price}</td>
            <td><button class="remove-btn" data-index="${index}">Xóa</button></td>
            </tr>
        `
      )
      .join("");

    const tfoot = this.cartEl.querySelector("tfoot");
    tfoot.innerHTML = `
            <tfoot>
            <tr>
                <td colspan="3">Tổng</td>
                <td>${totalQty}</td>
                <td colspan="2">${totalPrice}</td>
            </tr>
            </tfoot>
        `;

    if (!this.cartEl.querySelector(".actions")) {
      const actionDiv = document.createElement("div");
      actionDiv.className = "actions";
      actionDiv.innerHTML = `
    <hr />
    <button class="update-cart">Cập nhật giỏ hàng</button>
    <button class="delete-cart">Xóa giỏ hàng</button>
  `;
      this.cartEl.appendChild(actionDiv);
    }
  }

  addItem(name, price, qty) {
    const existedItem = this.cartItems.find((item) => item.name === name);
    if (existedItem) {
      existedItem.qty += qty;
    } else {
      this.cartItems.push({ name, price, qty });
    }
    this.renderCart();
    this.saveCart();
  }

  bindAddButtons() {
    this.addBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const qty = +btn.previousElementSibling.value;
        const price = +btn.parentElement.previousElementSibling.innerText;
        const name =
          btn.parentElement.previousElementSibling.previousElementSibling
            .innerText;
        this.addItem(name, price, qty);
      });
    });
  }

  bindCartActions() {
    this.cartEl.addEventListener("click", (e) => {
      if (e.target.closest(".delete-cart")) {
        this.clearCart();
      }

      if (e.target.closest(".remove-btn")) {
        const index = +e.target.dataset.index;
        this.removeItem(index);
      }

      if (e.target.closest(".update-cart")) {
        this.updateQuantities();
      }
    });
  }

  updateQuantities() {
    const inputs = this.cartEl.querySelectorAll(".qty-input");
    inputs.forEach((input) => {
      const index = +input.dataset.index;
      const newQty = +input.value;
      const item = this.cartItems[index];

      if (item) {
        if (newQty > 0) item.qty = newQty;
        else this.cartItems.splice(index, 1);
      }
    });
    alert("Cập nhật giỏ hàng thành công!");
    this.renderCart();
    this.saveCart();
  }

  removeItem(index) {
    if (confirm("Are you sure?")) {
      this.cartItems.splice(index, 1);
      alert("Xóa sản phẩm thành công!");
      this.renderCart();
      this.saveCart();
    }
  }

  clearCart() {
    if (confirm("Are you sure?")) {
      this.cartItems = [];
      alert("Xóa giỏ hàng thành công!");
      this.renderCart();
      this.saveCart();
    }
  }

  saveCart() {
    localStorage.setItem("cart", JSON.stringify(this.cartItems));
  }
}
