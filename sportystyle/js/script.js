let carrito = JSON.parse(sessionStorage.getItem("carrito")) || [];

window.agregarAlCarrito = function (nombre, precio) {
  const productoExistente = carrito.find((producto) => producto.nombre === nombre);

  if (productoExistente) {
    productoExistente.cantidad++;
  } else {
    carrito.push({
      nombre: nombre,
      precio: precio,
      cantidad: 1,
    });
  }

  sessionStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
};

function mostrarCarrito() {
  const carritoDiv = document.getElementById("carrito");
  const totalElemento = document.getElementById("total");

  carritoDiv.innerHTML = "";

  if (carrito.length === 0) {
    carritoDiv.innerHTML = "<p>El carrito está vacío</p>";
    totalElemento.textContent = "Total: $0";
    return;
  }

  let total = 0;

  carrito.forEach((producto) => {
    total += producto.precio * producto.cantidad;

    carritoDiv.innerHTML += `
      <div>
        <p>${producto.nombre} - $${producto.precio} x ${producto.cantidad}</p>
      </div>
    `;
  });

  totalElemento.textContent = `Total: $${total}`;
}

mostrarCarrito();

function vaciarCarrito() {
  carrito = [];
  sessionStorage.removeItem("carrito");
  mostrarCarrito();
}
document.getElementById("formularioCompra").addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const direccion = document.getElementById("direccion").value;
  const correo = document.getElementById("correo").value;
  const telefono = document.getElementById("telefono").value;

  if (carrito.length === 0) {
    alert("Debes agregar productos al carrito antes de comprar.");
    return;
  }

  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailValido.test(correo)) {
  alert("Ingresa un correo válido (ej: usuario@gmail.com)");
  return;
}

  if (!/^[0-9]+$/.test(telefono)) {
    alert("El teléfono debe contener solo números.");
    return;
  }

  let total = 0;
  let resumen = "";

  carrito.forEach((producto) => {
    total += producto.precio * producto.cantidad;
    resumen += `<p>${producto.nombre} x ${producto.cantidad} - $${producto.precio * producto.cantidad}</p>`;
  });

  document.getElementById("confirmacion").innerHTML = `
    <h2>Gracias por tu compra, ${nombre}</h2>
    <p><strong>Dirección:</strong> ${direccion}</p>
    <p><strong>Correo:</strong> ${correo}</p>
    <p><strong>Teléfono:</strong> ${telefono}</p>
    <h3>Detalle del pedido:</h3>
    ${resumen}
    <h3>Total: $${total}</h3>
  `;

  carrito = [];
  sessionStorage.removeItem("carrito");
  mostrarCarrito();
  this.reset();
});

let auth0Client = null;

async function iniciarAuth0() {
  auth0Client = await auth0.createAuth0Client({
    domain: "ajn.us.auth0.com",
    clientId: "8lcAyIeIWnWHMWt0upNq2UvYI3BLLPLU",
    authorizationParams: {
      redirect_uri: window.location.origin,
    },
  });

  if (window.location.search.includes("code=") && window.location.search.includes("state=")) {
    await auth0Client.handleRedirectCallback();
    window.history.replaceState({}, document.title, "/");
  }

  const autenticado = await auth0Client.isAuthenticated();

  if (autenticado) {
    const usuario = await auth0Client.getUser();

    document.getElementById("bienvenida").textContent =
      `Bienvenido, ${usuario.name}`;

    document.getElementById("btnLogin").style.display = "none";
    document.getElementById("btnLogout").style.display = "inline-block";
  }
}

document.getElementById("btnLogin").addEventListener("click", async () => {
  await auth0Client.loginWithRedirect();
});

document.getElementById("btnLogout").addEventListener("click", () => {
  sessionStorage.clear();

  auth0Client.logout({
    logoutParams: {
      returnTo: window.location.origin,
    },
  });
});

iniciarAuth0();
