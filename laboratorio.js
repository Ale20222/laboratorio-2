/*

//Ejercicio 1

function Biblioteca(titulo, autor) {

    this.titulo = titulo;
    this.autor = autor;
    this.prestado = false;
    
    this.prestar = function() {
        if (this.prestado === false) {
            this.prestado = true;
            console.log("El libro está disponible");
        }else{
            console.log("El libro  no está dispo");
        }
    };
}
let unLibro = new Biblioteca("La divina comedia", "Dante Alighieri");
unLibro.prestar();
unLibro.prestar();


//Ejercicio 2

function ListaCompras() {

    this.productos = [];
    this.agregar = function(producto) {
        this.productos.push(producto);
    };

    this.mostrar = function() {
        for (let i = 0; i < this.productos.length; i++) {
            console.log((i + 1) + ". " + this.productos[i]);
        }
    };
}

let lista = new ListaCompras();

lista.agregar("salchichas");
lista.agregar("leche");
lista.agregar("pan");
lista.agregar("huevos");
lista.agregar("queso");

lista.mostrar();


//Ejercicio 3

function Reproductor() {
    this.estado = "detenido";

    this.play = function() {
        if (this.estado === "detenido" || this.estado === "pausado") {
            this.estado = "reproduciendo";
            console.log("Reproduciendo música");

        } else {
            console.log("La música ya se está reproduciendo");
        }
    };

    this.pausar = function() {
        if (this.estado === "reproduciendo") {
            this.estado = "pausado";
            console.log("Música pausada");

        } else {
            console.log("La música no está reproduciéndose");
        }
    };

    this.detener = function() {
        if (this.estado === "reproduciendo" || this.estado === "pausado") {
            this.estado = "detenido";
            console.log("Música detenida");

        } else {
            console.log("La música ya está detenida");
        }
    };
}

let musica = new Reproductor();

musica.detener();
musica.pausar();
musica.play();
musica.play();
musica.pausar();
musica.pausar();

*/

//Ejercicio 4

function Carrito() {
    this.productos = [];
    this.total = 0;

    this.agregarProducto = function(nombre, precio) {
        this.productos.push(nombre);
        this.total += precio;
        console.log(nombre + " agregado al carrito");
    };

    this.calcularDescuento = function() {
        let totalFinal = this.total;

        if (this.total > 100) {
            totalFinal = this.total - (this.total * 0.10);
            console.log("Descuento del 10%");
            console.log("Total a pagar: $" + totalFinal);

        } else if (this.total > 50 && this.total <= 100) {
            totalFinal = this.total - (this.total * 0.05);
            console.log("Descuento del 5%");
            console.log("Total a pagar: $" + totalFinal);

        } else {
            console.log("No hay descuento");
            console.log("Total a pagar: $" + this.total);
        }
    };
}

let compra = new Carrito();

compra.agregarProducto("Candongas", 40);
compra.agregarProducto("Aretes", 60);

compra.calcularDescuento();