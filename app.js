const inpuntUserValue = document.querySelector(".ingresarItem")
const btnCrearItem = document.querySelector(".btncrearItem")
const contLista = document.querySelector(".listaItem")

function crearItem(){
    let tarea = inpuntUserValue.value;
    if(tarea.trim() === ""){
        alert(`Favor ingresar un valor valido para registrar. `)
    }else{
        //Crear elementos nuevos en el DOM 
        const item = document.createElement(`div`);
        item.classList.add(`item`);
        const contTexto = document.createElement(`div`);
        contTexto.classList.add(`contTexto`)
        const txtTarea = document.createElement(`p`)
        txtTarea.classList.add(`txtTarea`)
        txtTarea.innerText = tarea;
        const contIconos = document.createElement(`div`)
        contIconos.classList.add(`contIconos`)
        const check = document.createElement(`i`)
        check.classList.add(`bi`,`bi-check2-circle`)
        const trash = document.createElement(`i`)
        trash.classList.add(`bi`,`bi-trash2-fill`)
        inpuntUserValue.value = "";

        check.addEventListener(`click`,()=>{
            txtTarea.classList.toggle(`txtTareaCompleta`)
        }
    )
        trash.addEventListener(`click`,()=>{
            item.remove();
        })    

        //Asignacion de herencia de los elementos 
        contLista.appendChild(item);
        item.appendChild(contTexto);
        item.appendChild(contIconos);
        contTexto.appendChild(txtTarea);
        contIconos.appendChild(check)
        contIconos.appendChild(trash)

    }

}
btnCrearItem.addEventListener(`click`, crearItem);