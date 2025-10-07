// Lấy phần tử
const offcanvasMenuEl = document.getElementById('offcanvasMenu');
const searchBoxEl = document.getElementById('searchBox');
const mainContent = document.getElementById('mainContent');
const links = document.querySelectorAll('.load-page');

// Khởi tạo instance bootstrap
const offcanvasMenu = new bootstrap.Offcanvas(offcanvasMenuEl);
const searchCollapse = new bootstrap.Collapse(searchBoxEl, { toggle: false });

// Đảm bảo chỉ mở 1 trong 2 (searchBox hoặc offcanvasMenu)
searchBoxEl.addEventListener('show.bs.collapse', () => offcanvasMenu.hide());
offcanvasMenuEl.addEventListener('show.bs.offcanvas', () => searchCollapse.hide());

// Tự động đóng menu khi chuột rời
offcanvasMenuEl.addEventListener('mouseleave', () => offcanvasMenu.hide());

// Hàm load page
function loadPage(file) {
  fetch(file)
    .then(res => res.ok ? res.text() : Promise.reject('Không tải được file'))
    .then(html => mainContent.innerHTML = html)
    .catch(err => mainContent.innerHTML = `<p class="text-danger">Lỗi: ${err}</p>`);
}

// Load mặc định Trang chủ
loadPage('home.html');

// Xử lý click menu
links.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    loadPage(link.dataset.file);
    offcanvasMenu.hide(); // Đóng menu mobile
  });
});

// Giỏ hàng
let cart = [];

function addToCart(name, price) {
  cart.push({ name, price });
  renderCart();
}

function renderCart() {
  const list = document.getElementById("cartList");
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  list.innerHTML = cart.map(item =>
    `<li class="list-group-item">${item.name} - ${item.price} đ</li>`
  ).join('');

  document.getElementById("cartTotal").innerText = total;
}

// Đăng ký / Đăng nhập
function register() {
  localStorage.setItem("user", document.getElementById("regUser").value);
  localStorage.setItem("pass", document.getElementById("regPass").value);
  alert("Đăng ký thành công!");
}

function login() {
  const user = document.getElementById("loginUser").value;
  const pass = document.getElementById("loginPass").value;
  alert(
    user === localStorage.getItem("user") && pass === localStorage.getItem("pass")
      ? "Đăng nhập thành công!"
      : "Sai tài khoản hoặc mật khẩu"
  );
}
