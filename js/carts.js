const URL = "http://localhost:3000/carts";

// 🛒 OBTENER CARRITO POR ID

async function getCart(){

  let id = document.getElementById("cartId").value;

  let response = await fetch(`${URL}/${id}`);

  if(response.status != 200){
    alert("Carrito no encontrado");
    return;
  }

  let cart = await response.json();

  renderCart(cart.products);

  let total = calculateTotal(cart.products);
  document.getElementById("total").innerHTML = `Total: $${total}`;
}


// RENDERIZAR PRODUCTOS

function renderCart(products){

  let container = document.getElementById("cartContainer");
  container.innerHTML = "";

  if(products.length === 0){
    container.innerHTML = "<p>No hay productos en el carrito</p>";
    return;
  }

  products.forEach(p => {

    let col = document.createElement("div");
    col.className = "col-md-4 mb-3";

    col.innerHTML = `
      <div class="card">
        <img src="${p.thumbnail}" class="card-img-top">
        <div class="card-body">
          <h5>${p.title}</h5>
          <p>💲 ${p.price}</p>
          <p>Cantidad: ${p.quantity}</p>
          <p>Total: ${p.total}</p>

          <div class="d-flex gap-2">
            <button class="btn btn-warning"
              onclick='editProduct(${JSON.stringify(p)})'>
              ✏️ Editar
            </button>

            <button class="btn btn-danger"
              onclick="removeProduct(${p.id})">
              ❌ Eliminar
            </button>
          </div>

        </div>
      </div>
    `;

    container.appendChild(col);
  });
}


//  AGREGAR PRODUCTO

async function addToCart(product){

  let cartId = document.getElementById("cartId").value;

  let response = await fetch(`${URL}/${cartId}`);
  let cart = await response.json();

  let existing = cart.products.find(p => p.id == product.id);

  if(existing){
    existing.quantity += 1;
    existing.total = existing.price * existing.quantity;
  }else{
    cart.products.push({
      id: product.id,
      title: product.title,
      price: product.price,
      quantity: 1,
      total: product.price,
      thumbnail: product.thumbnail
    });
  }

  await updateCart(cart);
  getCart();
}


// ELIMINAR PRODUCTO

async function removeProduct(productId){

  let cartId = document.getElementById("cartId").value;

  let response = await fetch(`${URL}/${cartId}`);
  let cart = await response.json();

  cart.products = cart.products.filter(p => p.id != productId);

  await updateCart(cart);
  getCart();
}


//  CARGAR DATOS EN FORM

function editProduct(product){

  document.getElementById("editId").value = product.id;
  document.getElementById("editTitle").value = product.title;
  document.getElementById("editPrice").value = product.price;
  document.getElementById("editQuantity").value = product.quantity;
  document.getElementById("editImage").value = product.thumbnail;
}


//  ACTUALIZAR PRODUCTO

async function updateProduct(){

  let cartId = document.getElementById("cartId").value;

  let response = await fetch(`${URL}/${cartId}`);
  let cart = await response.json();

  let id = document.getElementById("editId").value;

  if(!id){
    alert("Primero selecciona un producto para editar");
    return;
  }

  let product = cart.products.find(p => p.id == id);

  product.title = document.getElementById("editTitle").value;
  product.price = parseFloat(document.getElementById("editPrice").value);
  product.quantity = parseInt(document.getElementById("editQuantity").value);
  product.thumbnail = document.getElementById("editImage").value;

  product.total = product.price * product.quantity;

  await updateCart(cart);

  clearForm();
  getCart();
}

//crar productos

async function createProduct(){

  let cartId = document.getElementById("cartId").value;

  let response = await fetch(`${URL}/${cartId}`);
  let cart = await response.json();

  let title = document.getElementById("editTitle").value;
  let price = parseFloat(document.getElementById("editPrice").value);
  let quantity = parseInt(document.getElementById("editQuantity").value);
  let thumbnail = document.getElementById("editImage").value;

  // Validación básica
  if(!title || isNaN(price) || isNaN(quantity)){
    alert("Completa todos los campos correctamente");
    return;
  }

  let newId = Date.now(); // ID único

  cart.products.push({
    id: newId,
    title: title,
    price: price,
    quantity: quantity,
    total: price * quantity,
    thumbnail: thumbnail
  });

  await updateCart(cart);

  clearForm();
  getCart();
}


// ACTUALIZAR CARRITO

async function updateCart(cart){

  await fetch(`${URL}/${cart.id}`,{
    method:"PUT",
    headers:{
      "Content-Type":"application/json"
    },
    body: JSON.stringify(cart)
  });

}


// CALCULAR TOTAL

function calculateTotal(products){

  let total = 0;

  products.forEach(p=>{
    total += p.total;
  });

  return total.toFixed(2);
}

//lIMPIAR FORMULARIO

function clearForm(){
  document.getElementById("editId").value = "";
  document.getElementById("editTitle").value = "";
  document.getElementById("editPrice").value = "";
  document.getElementById("editQuantity").value = "";
  document.getElementById("editImage").value = "";
}


//navber

// Obtiene la URL de la página actual
const currentPage = window.location.pathname.split("/").pop();

// Selecciona todos los links de la navbar
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

navLinks.forEach(link => {
    // Obtiene el href de cada link
    const href = link.getAttribute('href');

    // Si coincide con la página actual, le añade la clase 'active'
    if(href === currentPage) {
        link.classList.add('active');
    } else {
        link.classList.remove('active');
    }
});