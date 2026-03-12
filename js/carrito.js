let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function agregarCarrito(id){

carrito.push(id);

localStorage.setItem("carrito", JSON.stringify(carrito));

alert("Producto agregado al carrito");

}