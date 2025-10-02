// Modificar contenido de HTML
// getElementById ---> selecciona un elemento por su id
let titulo = document.getElementById("titulo")
let parrafo = document.getElementById("parrafo")

titulo.innerHTML = "Katherin Romero";
parrafo.innerHTML = "Hola, soy Katherin Romero";

// Método getElementsByTagName
// Selecciona todos los elementos que tengan la etiqueta que le indiquemos
let parrafos = document.getElementsByTagName("p")
for (let i = 0; i < parrafos.length; i++) {
   console.log(parrafos[i].innerHTML)
}

// Método getElementsByClassName
// Selecciona todos los elementos que tengan la clase que le indiquemos
let titulos = document.getElementsByClassName("titulos")
console.log(titulos.length)

// Método querySelectorAll
// Selecciona todos los elementos que coincidan con el selector CSS que le indiquemos
let todosLosParrafos = document.querySelectorAll("p")
console.log(todosLosParrafos.length)

// Formulario
function mostrarValores() {
   let formulario = document.forms['formulario'] // Obtiene el formulario con el nombre 'formulario'
   let texto = "" // Variable donde vamos a guardar el texto con los valores
   for (let elemento of formulario) {
      texto += elemento.value + '<br/>'
   }
   document.getElementById("valores").innerHTML = texto // Muestra en el HTML
}

// Formulario 2
function mostrarValores2() {
   let formulario2 = document.forms['formulario2']
   let texto = ""

   let nombre = formulario2['nombre2']
   let apellido = formulario2['apellido2']
   let email = formulario2['email2']
   let contraseña = formulario2['contraseña2']

   texto += nombre.value + '<br/>'
   texto += apellido.value + '<br/>'
   texto += email.value + '<br/>'
   texto += contraseña.value + '<br/>'

   document.getElementById("valores2").innerHTML = texto
}

// Cambio del DOM con botones
function mostrar() {
   document.getElementById('cambio').innerHTML = "Título cambiado"
}

// Cambiar una imagen
function cambiarImagen() {
   document.getElementById("imagen").src = "imagenes/imagen2.jpg"
}

// Función editar CSS
function color() {
   document.getElementById("titulo").style.color = "#92309b99"
}
