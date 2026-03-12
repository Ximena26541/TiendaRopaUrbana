const productos = [

{
id:1,
nombre:"Playera San Antonio",
precio:350,
categoria:"playera",
imagen:"img/playera.jpg"
},

{
id:2,
nombre:"Sudadera WI IAT",
precio:650,
categoria:"sudadera",
imagen:"img/sudadera1.jpg"
},

{
id:3,
nombre:"Gorra New era",
precio:1500,
categoria:"gorra",
imagen:"img/Gorra_new_era.jpg"
},

{
id:4,
nombre:"Sudadera Los Angeles",
precio:550,
categoria:"sudadera",
imagen:"img/Hoodie.jpg"
},

{
id:5,
nombre:"Blusa California",
precio:380,
categoria:"blusas",
imagen:"img/Blusas.jpg"
},

{
id:6,
nombre:"Falda de Mezclilla",
precio:500,
categoria:"faldas",
imagen:"img/Falda.jpg"
}

];

mostrar(productos);

function mostrar(lista){

let contenedor = document.getElementById("productos");

contenedor.innerHTML="";

for(let i=0;i<lista.length;i++){

let p = lista[i];

contenedor.innerHTML +=

`
<div class="col-md-4">

<div class="card mb-3">

<img src="${p.imagen}" class="card-img-top">

<div class="card-body">

<h5>${p.nombre}</h5>

<p>$${p.precio}</p>

<a href="detalle.html?id=${p.id}" class="btn btn-info">
Detalle
</a>

<button onclick="agregarCarrito(${p.id})" class="btn btn-success">
Agregar
</button>

</div>

</div>

</div>
`;

}

}

function filtrar(){

let categoria = document.getElementById("categoria").value;
let precio = document.getElementById("precio").value;

let resultado = productos.filter(p =>

(categoria=="todos" || p.categoria==categoria) &&
(precio=="" || p.precio <= precio)

);

mostrar(resultado);

}