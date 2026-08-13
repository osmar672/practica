//Ejercicio 1 — includes() y some()
function validarInventario(productos) {
    return productos.includes("agotado") ||
           productos.some(producto => producto.length > 15);
}

console.log(validarInventario(["pan", "leche", "agotado"])); 
// true

console.log(validarInventario(["pan", "supermercado"])); 
// true

console.log(validarInventario(["pan", "leche", "arroz"])); 
// false






//Ejercicio 2 — find() y slice()

 const usuarios = [
    { nombre: "Ana", edad: 17 },
    { nombre: "Luis", edad: 20 },
    { nombre: "Pedro", edad: 25 },
    { nombre: "Maria", edad: 16 }
];

const mayores = usuarios.find(usuario => usuario.edad > 18);
const primeros = usuarios.slice(0, 3);

console.log(mayores);
console.log(primeros);





//Código corregido:
const usuarios = [
    { nombre: "Ana", edad: 17 },
    { nombre: "Luis", edad: 20 },
    { nombre: "Pedro", edad: 25 },
    { nombre: "Maria", edad: 16 }
];

const mayorEdad = usuarios.find(usuario => usuario.edad >= 18);
const primerosTres = usuarios.slice(0, 3);

console.log(mayorEdad);
console.log(primerosTres);




//Ejercicio 3 — trim() y replace()

let texto = " Hola, MUNDO!! ";

let resultado = texto
    .trim()
    .replace(",", "")
    .replace("!!", "")
    .toLowerCase()
    .replace(" ", " ");

console.log(resultado);



//Solución 2:

let texto = " Hola, MUNDO!! ";


let resultado = texto
    .trim()
    .replace(/,/g, "")
    .replace(/!/g, "")
    .toLowerCase();


console.log(resultado);







//Ejercicio 4 — parseInt() y parseFloat()
console.log(parseInt("25px"));       
// 25


console.log(parseFloat("3.50 kg"));  
// 3.5


console.log(parseInt("  42  "));     
// 42


console.log(parseFloat("  7.25  ")); 
// 7.25


console.log(parseInt("abc"));        
// NaN


console.log(parseFloat("abc"));      
// NaN


console.log(parseInt("FF", 16));     
// 255


console.log(parseInt("12.9"));       
// 12








//Ejercicio 5 — split() y repeat()

//Código original:

function factura(productos) {
    console.log("FACTURA");
    console.log("--------------------");


    console.log(productos);


    console.log("--------------------");
}


factura("Pan, Leche, Arroz");

//Código refactorizado:

function factura(productos) {
    const lista = productos.split(",");


    console.log("FACTURA");
    console.log("-".repeat(40));


    lista.forEach(producto => {
        console.log(producto.trim());
    });


    console.log("-".repeat(40));
}


factura("Pan, Leche, Arroz");


//Parte B — Sin IA
//Ejercicio 6 — Contar palabras
function contarPalabras(frase) {
    return frase.trim().split(" ").length;
}


console.log(contarPalabras(" el sol brilla hoy "));



//Ejercicio 7 — Buscar el primer aprobado
const notas = [3, 5, 4, 8, 6];


const aprobado = notas.find(nota => nota >= 6);


console.log(aprobado);

Resultado:

8

//Si ninguna nota cumple la condición:

const notas = [3, 4, 5];


const aprobado = notas.find(nota => nota >= 6);


console.log(aprobado);

//Resultado:

//undefined



//jercicio 8 — Validar una contraseña
function esSegura(clave) {
    const tieneNumeros = clave.split("").some(caracter => 
        caracter >= "0" && caracter <= "9"
    );


    return clave.includes("#") && tieneNumeros;
}


console.log(esSegura("casa#4"));
console.log(esSegura("casa"));







//Ejercicio 9 — Extraer y formatear
const fecha = "2025-07-24";


const año = fecha.slice(0, 4);


const fechaFormateada = fecha
    .slice(8, 10) + "/" +
    fecha.slice(5, 7) + "/" +
    fecha.slice(0, 4);


console.log(año);
console.log(fechaFormateada);






//Ejercicio 10 — Convertir y sumar cantidades
const cantidadTexto = "15 unidades";
const pesoTexto = "3.50 kg";


// Uso parseInt porque necesito convertir "15 unidades" a un número entero.
const cantidad = parseInt(cantidadTexto);


// Uso parseFloat porque "3.50 kg" contiene un número decimal.
const peso = parseFloat(pesoTexto);


const resultado = cantidad + peso;


const resultadoTexto = resultado.toString();


console.log(resultadoTexto);