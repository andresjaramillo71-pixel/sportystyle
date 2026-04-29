# SportyStyle - Tienda Web

## Descripción
Este proyecto consiste en una mini aplicación web de una tienda deportiva llamada **SportyStyle**.

La idea principal fue simular una tienda online donde el usuario puede:
- Iniciar sesión
- Ver productos
- Agregar productos al carrito
- Completar una compra

---

## Inicio de sesión (Auth0)
Se utilizó **Auth0** para manejar el inicio de sesión.

Cuando el usuario inicia sesión:
- Es redirigido a Auth0
- Luego vuelve a la página ya autenticado
- Se muestra su nombre en pantalla

Al cerrar sesión:
- Se eliminan los datos guardados
- El usuario vuelve al estado inicial

---

## Productos
La tienda cuenta con tres productos:
- Camiseta deportiva
- Pantalones deportivos
- Botella de agua

Cada producto tiene:
- Imagen
- Nombre
- Descripción
- Precio
- Botón para agregar al carrito

---

## Carrito de compras
El usuario puede agregar productos al carrito mediante el botón correspondiente.

El carrito muestra:
- Nombre del producto
- Precio
- Cantidad
- Total de la compra

Si se agrega el mismo producto varias veces, se aumenta la cantidad.

---

## Session Storage
Se utilizó **Session Storage** para guardar los productos del carrito.

Esto permite que:
- Los productos se mantengan mientras el usuario navega
- No se pierdan al recargar la página
- Se eliminen al cerrar sesión o finalizar la compra

---

## Formulario de compra
Para completar la compra, el usuario debe llenar un formulario con:
- Nombre
- Dirección
- Correo electrónico
- Teléfono

### Validaciones:
- El correo debe tener formato válido (ej: usuario@gmail.com)
- El teléfono solo permite números

Al finalizar:
- Se muestra un mensaje de confirmación
- Se presenta el resumen del pedido
- Se limpia el carrito

---

## Diseño
Se utilizó CSS para:
- Dar un estilo oscuro a la página
- Centrar el contenido
- Mejorar la visualización de los productos
- Hacer la interfaz más clara e intuitiva

---

## Tecnologías utilizadas
- HTML
- CSS
- JavaScript
- Auth0

---

## Estructura del proyecto
sportystyle/
├── index.html
├── css/
│ └── styles.css
├── js/
│ └── script.js
├── img/
└── README.md

---

## Conclusión
Este proyecto permitió aplicar conceptos de desarrollo web como manejo de sesiones, autenticación y validación de datos, simulando una tienda online básica.