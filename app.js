import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot, deleteDoc, doc } 
from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function agregarProducto() {
    let nombre = document.getElementById("nombre").value;
    let cantidad = document.getElementById("cantidad").value;
    let precio = document.getElementById("precio").value;

    await addDoc(collection(db, "inventario"), {
        nombre,
        cantidad: Number(cantidad),
        precio: Number(precio)
    });

    document.getElementById("nombre").value = "";
    document.getElementById("cantidad").value = "";
    document.getElementById("precio").value = "";
}

const tabla = document.getElementById("tabla");

onSnapshot(collection(db, "inventario"), (snapshot) => {
    tabla.innerHTML = "";
    snapshot.forEach((docu) => {
        const p = docu.data();
        tabla.innerHTML += `
            <tr>
                <td>${p.nombre}</td>
                <td>${p.cantidad}</td>
                <td>Bs ${p.precio}</td>
                <td>
                    <button onclick="eliminar('${docu.id}')">Eliminar</button>
                </td>
            </tr>
        `;
    });
});

window.eliminar = async (id) => {
    await deleteDoc(doc(db, "inventario", id));
};
