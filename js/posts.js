const URL = "http://localhost:3000/posts";

// Obtener siguiente id disponible
async function getNextId(){
    let response = await fetch(URL);
    let posts = await response.json();
    let ids = posts.map(p => Number(p.id));
    let nextId = 1;
    while(ids.includes(nextId)) nextId++;
    return nextId;
}

// Consultar todos
async function getAllPosts(){
    let response = await fetch(URL);
    let posts = await response.json();
    posts.sort((a,b)=>Number(a.id)-Number(b.id));
    let container = document.getElementById("container");
    container.innerHTML = "";
    posts.forEach(post => tableLoad(post));
}

// Buscar por ID
async function getFindByIdPost(){
    let id = document.getElementById("idFilter").value;
    let response = await fetch(URL+"/"+id);
    if(response.status!=200){
        alert("Post no encontrado");
        return;
    }
    let post = await response.json();
    let container = document.getElementById("container");
    container.innerHTML = "";
    tableLoad(post);
}

// Crear post
async function createPost(){
    let id = document.getElementById("id").value || await getNextId();
    let check = await fetch(URL+"/"+id);
    if(check.status==200){ alert("ERROR: El ID ya existe"); return; }

    let post = {
        id:id,
        title:document.getElementById("title").value,
        body:document.getElementById("body").value,
        tags:document.getElementById("tags").value.split(",").map(t=>t.trim()),
        reactions: { likes: 0, dislikes: 0 },
        views: Number(document.getElementById("views").value) || 0,
        userId: Number(document.getElementById("userId").value) || 0
    };

    await fetch(URL,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(post)
    });

    getAllPosts();
    clearForm();
}

// Cargar post para editar
function loadPost(post){
    document.getElementById("id").value = post.id;
    document.getElementById("title").value = post.title;
    document.getElementById("body").value = post.body;
    document.getElementById("tags").value = post.tags.join(", ");
    document.getElementById("views").value = post.views;
    document.getElementById("userId").value = post.userId;
}

// Actualizar post
async function updatePost(){
    let id = document.getElementById("id").value;
    let post = {
        title:document.getElementById("title").value,
        body:document.getElementById("body").value,
        tags:document.getElementById("tags").value.split(",").map(t=>t.trim()),
        views: Number(document.getElementById("views").value) || 0,
        userId: Number(document.getElementById("userId").value) || 0
    };
    await fetch(URL+"/"+id,{
        method:"PUT",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(post)
    });
    getAllPosts();
    clearForm();
}

// Eliminar post
async function deletePostById(id){
    if(!confirm("¿Eliminar post?")) return;
    await fetch(URL+"/"+id,{ method:"DELETE" });
    getAllPosts();
}

// Mostrar tabla
function tableLoad(post){
    if(!post.id || !post.title) return;

    let container=document.getElementById("container");
    let register=document.createElement("tr");

    register.innerHTML = `
        <td>${post.id}</td>
        <td>${post.title}</td>
        <td>${post.body}</td>
        <td>${post.tags.join(", ")}</td>
        <td>${post.reactions.likes}</td>
        <td>${post.reactions.dislikes}</td>
        <td>${post.views}</td>
        <td>${post.userId}</td>
        <td>
            <i class="bi bi-pencil-square text-warning" style="cursor:pointer;font-size:20px" onclick='loadPost(${JSON.stringify(post)})'></i>
            <i class="bi bi-trash text-danger ms-3" style="cursor:pointer;font-size:20px" onclick="deletePostById('${post.id}')"></i>
        </td>
    `;
    container.appendChild(register);
}

// Limpiar formulario
function clearForm(){
    document.getElementById("id").value="";
    document.getElementById("title").value="";
    document.getElementById("body").value="";
    document.getElementById("tags").value="";
    document.getElementById("views").value="";
    document.getElementById("userId").value="";
}

// Cargar al iniciar
window.onload = getAllPosts;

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