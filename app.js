//Se agrega archvio en VS

// PASO 1️⃣: Escuchamos cuando el usuario envía el formulario
//Busca el form en la página          //activa el evento al enviarse  (Se ejecuta la función)
document.querySelector("form").addEventListener("submit", function (event) {

   // PASO 2️⃣: Evitamos que el navegador recargue la página
  event.preventDefault(); //evita que se recargue la página al enviar

   // PASO 3️⃣: Leemos los valores escritos por el usuario (SIEMPRE texto)
  const producto = document.getElementById("producto").value; //Busca el input con id="producto" y lee su valor en texto y lo guarda en la variable
  const cantidad = document.getElementById("cantidad").value; //Busca el input "cantidad "y guarda el valor tipo texto en cantidad
  const precio = document.getElementById("precio").value;  //Busca el input "precio" y guarda el valor tipo texto en precio

  console.log("Producto:", producto); //imprime en consola el producto ingresado por el usuario
  console.log("Cantidad:", cantidad); //imprime en consola la cantidad ingresada por el usuario
  console.log("Precio:", precio); //imprime en consola el precio ingresado por el usuario

    // PASO 4️⃣: Creamos un OBJETO JAVASCRIPT (NO es JSON todavía)
  const venta = {
    producto: producto,
    cantidad: Number(cantidad),
    precio: Number(precio)
  };

  console.log("Objeto venta:", venta); //Imprime el objeto en consola Fn-F12
  

  // PASO 5️⃣: Enviamos la petición HTTP al servidor usando fetch
  fetch("https://jsonplaceholder.typicode.com/posts", { //fetch sirve para hacer peticiones HTTP desde el navegador

     // PASO 6️⃣: Indicamos que es una petición POST (envío de datos)
    method: "POST",

     // PASO 7️⃣: Headers → le decimos al servidor que mandamos JSON
    headers: {
      "Content-Type": "application/json" //metadatos que viajan con la petición
    },

     // PASO 8️⃣: Convertimos el objeto JS → JSON (texto)
    body: JSON.stringify(venta) //Convierte el objeto JavaScript "venta" en texto JSON.
  })
  
      // PASO 9️⃣: El servidor responde → aquí recibimos la RESPUESTA HTTP
    .then(response => {
      console.log("Status HTTP:", response.status); // Respuesta del server 200, 201, etc.

      // PASO 🔟: Convertimos la respuesta JSON (texto) → objeto JavaScript
      return response.json();}) // Es importante poner el return para que el siguiente then. reciba la "promise" 
      
      // PASO 1️⃣1️⃣: Ya tenemos el objeto JavaScript que respondió el servidor
    .then(data => {
      alert("Venta enviada correctamente");
      console.log(data);
      })

      // PASO 1️⃣2️⃣: Si ocurre cualquier error (red, servidor, etc.)
    .catch(error => {
      console.error("Error:", error);
    });
  
});


//Esto hace exactamente lo mismo usando "async / await"
/*
document.querySelector("form").addEventListener("submit", async function (event) {
  event.preventDefault(); // Evita que la página se recargue

  const producto = document.getElementById("producto").value;
  const cantidad = document.getElementById("cantidad").value;
  const precio = document.getElementById("precio").value;

  const venta = {
    producto: producto,
    cantidad: Number(cantidad),
    precio: Number(precio)
  };

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(venta)
    });

    if (!response.ok) {
      throw new Error("Error HTTP: " + response.status);
    }

    const data = await response.json();

    console.log("Respuesta del servidor:", data);
    alert("Venta enviada correctamente");

  } catch (error) {
    console.error("Error al enviar la venta:", error);
    alert("Ocurrió un error al enviar la venta");
  }
});*/