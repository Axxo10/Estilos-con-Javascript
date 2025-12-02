const pelicula = document.getElementById("pelicula");
const nuevaPeli = document.createElement("li");

pelicula.append(nuevaPeli);
nuevaPeli.innerText = "kubo and the two strings";
nuevaPeli.classList.add("pelicula")
nuevaPeli.classList.add("pelicula" , "fond-dos");