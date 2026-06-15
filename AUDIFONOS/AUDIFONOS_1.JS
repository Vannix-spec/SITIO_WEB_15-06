let AvisodeEntrada = "Bienvenido a la seccion de los adifonos";
alert("Seccion de Audifonos");

function abrirMenu() {
            var menu = document.getElementById("menu-productos");

              if (menu.style.display === "block") {
                  menu.style.display = "none";
              }   else {
                  menu.style.display = "block";
                  }
        }