const fs = require('fs');

function readFile(file){
  const data = JSON.parse(fs.readFileSync(file, 'utf-8'));
  return Array.isArray(data) ? data : Object.values(data)[0];
}

const db = {
  products: readFile('products.json'),
  users: readFile('users.json'),
  carts: readFile('carts.json'),
  posts: readFile('posts.json')
};

fs.writeFileSync('db.json', JSON.stringify(db, null, 2));

console.log(" db.json creado correctamente");