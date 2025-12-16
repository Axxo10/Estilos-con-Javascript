const cursor = document.querySelector (".cursor");
document.addEventListener("mousemove" , (e) => {
    //console.log(e.clientX)
    //console.log(e.clientY)
    let mousex = e.clientX - 24;
    let mousey = e.clientY - 24;
   
    cursor.style.left = `${mousex}px`;
    cursor.style.top = `${mousey}px`;
} ) 

document.addEventListener("keydown" , (e) => {
    //console.log(e.key);
    switch (e.key){
    case "1":
            cursor.textContent = "🔥";
            document.body.style.backgroundColor = "#9005c7ff" ;
            break;
    case "2":
            cursor.textContent = "🐱‍👓";
            document.body.style.backgroundColor = "#05c7b7ff" ;
            break;
    case "3":
            cursor.textContent = "🗺";
            document.body.style.backgroundColor = "#c7ba05ff" ;
            break;
    case "4":
            cursor.textContent = "🎙";
            document.body.style.backgroundColor = "#73c705ff" ;
            break;
    default:
        cursor.textContent = "🧊";
        document.body.style.backgroundColor = "rgb(207, 2, 81)" ;
    }
})