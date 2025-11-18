
// 1. Barra de búsqueda principal
$('input[name="as_word"]')                          // Debe devolver el <input>


javascript
// 2. Botón lupa (buscar)
$('button.nav-search-btn')                          // Debe devolver el <button> con la lupa


javascript
// 3. Link "Ingresa" del header
$('a:has-text("Ingresa")')                          // Debe devolver el enlace azul


javascript
// 4. Link "Creá tu cuenta"
$('a:has-text("Creá tu cuenta")')                   // Debe devolver el enlace de registro


Ahora abre el modal de login haciendo clic manual en “Ingresa” y luego pega estas:

javascript
// 5. Campo email/teléfono/cédula (después de abrir el modal)
$('#user_id')                                       // Debe devolver el input con id="user_id"


javascript
// 6. Botón "Continuar" del login
$('button:has-text("Continuar")')                   // Debe devolver el botón azul grande


Ingresa cualquier correo (ej: prueba@test.com) y haz clic en Continuar, luego pega estas:

javascript
// 7. Campo contraseña
$('#password')                                      // Debe devolver el input de contraseña


javascript
// 8. Botón "Ingresar"
$('button:has-text("Ingresar")')                    // Debe devolver el botón final de login


javascript
// 9. Label asociado a la barra de búsqueda (opcional)
$('label[for="cb1-edit"]')                          // Aparece cuando haces foco en la barra


javascript
// 10. Bonus: Botón del carrito (ícono bolsa)
$('.nav-cart')                                      // Debe devolver el ícono del carrito

