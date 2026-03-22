const URL = "http://localhost:3000/products";


// obtener siguiente id disponible
async function getNextId(){

  let response = await fetch(URL);
  let products = await response.json();

  let ids = products.map(p => Number(p.id));

  let nextId = 1;

  while(ids.includes(nextId)){
  nextId++;
  }

  return nextId;

}


// CONSULTAR TODOS
async function getAllProducts(){

  let response = await fetch(URL);
  let products = await response.json();

  products.sort((a,b)=>{

  if(!a.id) return 1;
  if(!b.id) return -1;

  return Number(a.id) - Number(b.id);

  });

  let container = document.getElementById("container");
  container.innerHTML="";

  products.forEach(product=>{
  tableLoad(product);
  });

}


// BUSCAR POR ID
async function getFindByIdProduct(){

  let id=document.getElementById("idFilter").value;

  let response = await fetch(URL+"/"+id);

  if(response.status!=200){
  alert("Producto no encontrado");
  return;
  }

  let product=await response.json();

  let container=document.getElementById("container");
  container.innerHTML="";

  tableLoad(product);

}

// CREAR PRODUCTO
async function createProduct(){

  let id = document.getElementById("id").value;

  // si el usuario no escribe id se genera automáticamente
  if(id==""){
  id = await getNextId();
  }

  let check = await fetch(URL+"/"+id);

  if(check.status==200){
    alert("ERROR: El ID ya existe");
    return;
  }

  let product={
    id:id,
    title:document.getElementById("title").value,
    price:document.getElementById("price").value
  };

  await fetch(URL,{
    method:"POST",
    headers:{
    "Content-Type":"application/json"
  },
  body:JSON.stringify(product)
  });

  getAllProducts();
  clearForm();

}


// CARGAR PRODUCTO PARA EDITAR
function loadProduct(id,title,price){

  document.getElementById("id").value=id;
  document.getElementById("title").value=title;
  document.getElementById("price").value=price;

}


// MODIFICAR PRODUCTO
async function updateProduct(){

  let id=document.getElementById("id").value;

  let product={
    title:document.getElementById("title").value,
    price:document.getElementById("price").value
  };

  await fetch(URL+"/"+id,{
    method:"PUT",
    headers:{
    "Content-Type":"application/json"
  },
  body:JSON.stringify(product)
  });

  getAllProducts();
  clearForm();

}


// ELIMINAR DESDE TABLA
async function deleteProductById(id){

  if(!confirm("¿Eliminar producto?")) return;

  await fetch(URL+"/"+id,{
    method:"DELETE"
  })

  getAllProducts();

}


// MOSTRAR TABLA
function tableLoad(product){

  if(!product.id || !product.title || !product.price){
    return;
  }

  let container=document.getElementById("container");

  let register=document.createElement("tr");

  register.innerHTML=`
  <td>${product.id}</td>
  <td>${product.title}</td>
  <td>${product.price}</td>

  <td>

  <i class="bi bi-pencil-square text-warning"
  style="cursor:pointer;font-size:20px"
  onclick="loadProduct('${product.id}','${product.title}','${product.price}')"></i>

  <i class="bi bi-trash text-danger ms-3"
  style="cursor:pointer;font-size:20px"
  onclick="deleteProductById('${product.id}')"></i>

  </td>
  `;

  container.appendChild(register);

}


// LIMPIAR FORMULARIO
function clearForm(){

  document.getElementById("id").value="";
  document.getElementById("title").value="";
  document.getElementById("price").value="";

}


// CARGAR AL INICIAR
window.onload = getAllProducts;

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