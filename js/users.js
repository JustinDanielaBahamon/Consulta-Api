const URL = "http://localhost:3000/users"; // usa tu puerto

// OBTENER TODOS
async function getAllUsers(){
  let response = await fetch(URL);
  let users = await response.json();

  let container = document.getElementById("container");
  container.innerHTML="";

  users.forEach(user=>{
    tableLoad(user);
  });
}

// BUSCAR POR ID
async function getFindByIdUser(){

  let id = document.getElementById("idFilter").value;

  let response = await fetch(URL+"/"+id);

  if(response.status != 200){
    alert("Usuario no encontrado");
    return;
  }

  let user = await response.json();

  let container = document.getElementById("container");
  container.innerHTML="";

  tableLoad(user);
}

// CREAR
async function createUser(){

  let id = document.getElementById("id").value;

  let response = await fetch(URL);
  let users = await response.json();

  let ids = users.map(u => String(u.id));

  if(id !== ""){
    if(ids.includes(id)){
      alert("ID ya existe");
      return;
    }
  }else{
    let nextId = 1;
    while(ids.includes(String(nextId))){
      nextId++;
    }
    id = nextId;
  }

  let user = {
    id: id,
    firstName: document.getElementById("firstName").value,
    lastName: document.getElementById("lastName").value,
    email: document.getElementById("email").value
  };

  await fetch(URL,{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body: JSON.stringify(user)
  });

  getAllUsers();
  clearForm();
}

// ELIMINAR
async function deleteUser(id){

  if(!confirm("¿Eliminar usuario?")) return;

  await fetch(URL+"/"+id,{
    method:"DELETE"
  });

  getAllUsers();
}

// CARGAR EN FORM
function loadUser(id, firstName, lastName, email){
  document.getElementById("id").value = id;
  document.getElementById("firstName").value = firstName;
  document.getElementById("lastName").value = lastName;
  document.getElementById("email").value = email;
}

// TABLA
function tableLoad(user){

  let container = document.getElementById("container");

  let row = document.createElement("tr");

  row.innerHTML = `
    <td>${user.id}</td>
    <td>${user.firstName}</td>
    <td>${user.lastName}</td>
    <td>${user.email}</td>
    <td>
      <button onclick="loadUser('${user.id}','${user.firstName}','${user.lastName}','${user.email}')">✏️</button>
      <button onclick="deleteUser('${user.id}')">🗑️</button>
    </td>
  `;

  container.appendChild(row);
}

// LIMPIAR
function clearForm(){
  document.getElementById("id").value="";
  document.getElementById("firstName").value="";
  document.getElementById("lastName").value="";
  document.getElementById("email").value="";
}

// INICIO
window.onload = getAllUsers;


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