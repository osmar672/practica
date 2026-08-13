function generarRecibo() {
    const textoPedido = " Café Latte, Té Verde, Muffin de Arándanos, Café Latte ";
    const preciosCrudos = ["2500 colones", "1800.50 colones", "3200 colones"];

    // 1. Limpiar el texto y convertirlo en arreglo
    const productos = textoPedido.trim().split(", ");

    // 2. Verificar si contiene exactamente "Muffin de Arándanos"
    const tieneMuffin = productos.includes("Muffin de Arándanos");

    // 3. Verificar si algún producto tiene más de 15 caracteres
    const tieneNombreLargo = productos.some(producto => producto.length > 15);

    // 4. Obtener el primer producto que incluya "Café"
    const primerCafe = productos.find(producto => producto.includes("Café"));

    // 5. Obtener los dos primeros productos
    const pedidoResumen = productos.slice(0, 2);

    // 6. Convertir los precios a números y sumarlos
    let total = 0;

    preciosCrudos.forEach(precio => {
        if (precio.includes(".")) {
            total += parseFloat(precio);
        } else {
            total += parseInt(precio);
        }
    });

    // 7. Cambiar "colones" por "CRC"
    const etiquetaMoneda = "2500 colones".replace("colones", "CRC");

    // 8. Crear separador de 30 guiones
    const separador = "-".repeat(30);

    // 9. Convertir el total a cadena
    const totalTexto = total.toString();

    // 10. Mostrar el recibo completo
    console.log(separador);
    console.log("       CAFETERÍA KODEX");
    console.log(separador);
    console.log("Pedido:");

    pedidoResumen.forEach(producto => {
        console.log("- " + producto);
    });

    console.log(separador);
    console.log("Total: " + totalTexto + " CRC");
    console.log(separador);

    console.log("¿Tiene Muffin?: " + tieneMuffin);
    console.log("¿Hay nombre largo?: " + tieneNombreLargo);
    console.log("Primer Café: " + primerCafe);
    console.log("Etiqueta moneda: " + etiquetaMoneda);
}