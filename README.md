<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Inventario de Publicaciones</title>

    <style>
        body {
            font-family: Arial;
            background: #eef1f7;
            margin: 0;
            padding: 10px;
        }

        h1 {
            text-align: center;
            margin-bottom: 15px;
        }

        .container {
            max-width: 1200px;
            margin: auto;
            background: white;
            padding: 15px;
            border-radius: 12px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.15);
        }

        /* FORMULARIO RESPONSIVO */
        .form {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
            gap: 10px;
            margin-bottom: 20px;
        }

        input, select, button {
            padding: 10px;
            border-radius: 8px;
            border: 1px solid #ccc;
            width: 100%;
        }

        button {
            background: #0066ff;
            color: white;
            font-weight: bold;
            cursor: pointer;
        }

        /* BUSCADOR */
        .search-filter {
            display: flex;
            flex-direction: column;
            gap: 10px;
            margin-bottom: 20px;
        }

        @media (min-width: 600px) {
            .search-filter {
                flex-direction: row;
            }
        }

        /* TABLA */
        table {
            width: 100%;
            border-collapse: collapse;
            overflow-x: auto;
            display: block;
        }

        th, td {
            padding: 10px;
            border-bottom: 1px solid #ddd;
            text-align: center;
        }

        th {
            background: #f2f2f8;
        }

        img {
            width: 60px;
            height: 80px;
            object-fit: cover;
            border-radius: 6px;
        }

        .btnEditar {
            background: #ffa500;
            padding: 6px 12px;
            margin-right: 5px;
            border: none;
            color: white;
            border-radius: 6px;
        }

        .btnEliminar {
            background: #e63946;
            padding: 6px 12px;
            border: none;
            color: white;
            border-radius: 6px;
        }

        .btnWhats {
            background: #25D366;
            padding: 6px 12px;
            border: none;
            color: white;
            border-radius: 6px;
        }

        /* MODAL */
        .modal-bg {
            display: none;
            position: fixed;
            top: 0; left: 0;
            width: 100%; height: 100%;
            background: rgba(0,0,0,0.6);
            justify-content: center;
            align-items: center;
        }

        .modal {
            background: white;
            padding: 20px;
            width: 90%;
            max-width: 400px;
            border-radius: 10px;
        }

        .modal button {
            margin-top: 10px;
        }
    </style>

</head>
<body>

<h1>📚 Inventario de Publicaciones</h1>

<div class="container">

    <!-- BUSCADOR + FILTRO -->
    <div class="search-filter">
        <input id="buscar" placeholder="Buscar por nombre o abreviatura..." onkeyup="mostrarTabla()">
        <select id="filtroEstado" onchange="mostrarTabla()">
            <option value="Todos">Todos</option>
            <option value="Disponible">Disponible</option>
            <option value="Agotado">Agotado</option>
        </select>
    </div>

    <!-- FORMULARIO -->
    <div class="form">
        <input id="nombre" placeholder="Nombre">
        <input id="abreviatura" placeholder="Abreviatura (Ej: RV-12)">
        <input id="numero" type="number" placeholder="N° Publicación">
        <input id="anio" type="number" placeholder="Año">
        <input id="cantidad" type="number" placeholder="Cantidad">
        <select id="estado">
            <option value="Disponible">Disponible</option>
            <option value="Agotado">Agotado</option>
        </select>
        <input id="imagen" type="file" accept="image/*">
    </div>

    <button onclick="agregar()">Agregar Registro</button>

    <!-- TABLA -->
    <table>
        <thead>
            <tr>
                <th>Imagen</th>
                <th>Nombre</th>
                <th>Abrev.</th>
                <th>N°</th>
                <th>Año</th>
                <th>Cantidad</th>
                <th>Estado</th>
                <th>Acciones</th>
            </tr>
        </thead>
        <tbody id="tabla"></tbody>
    </table>

</div>

<!-- MODAL DE EDICIÓN -->
<div class="modal-bg" id="modalEditar">
    <div class="modal">
        <h3>Editar publicación</h3>

        <input id="editNombre">
        <input id="editAbreviatura">
        <input id="editNumero" type="number">
        <input id="editAnio" type="number">
        <input id="editCantidad" type="number">
        <select id="editEstado">
            <option value="Disponible">Disponible</option>
            <option value="Agotado">Agotado</option>
        </select>

        <button onclick="guardarEdicion()">Guardar cambios</button>
        <button onclick="cerrarModal()">Cancelar</button>
    </div>
</div>

<script>
    let registros = JSON.parse(localStorage.getItem("publicaciones")) || [];
    let indiceEditar = -1;

    const PASSWORD = "12345"; // Cambia aquí

    function guardarLocal() {
        localStorage.setItem("publicaciones", JSON.stringify(registros));
    }

    function mostrarTabla() {
        let tabla = document.getElementById("tabla");
        tabla.innerHTML = "";

        let buscar = document.getElementById("buscar").value.toLowerCase();
        let filtro = document.getElementById("filtroEstado").value;

        registros.forEach((item, index) => {
            let coincideBusqueda =
                item.nombre.toLowerCase().includes(buscar) ||
                item.abreviatura.toLowerCase().includes(buscar);

            let coincideEstado = (filtro === "Todos" || item.estado === filtro);

            if (coincideBusqueda && coincideEstado) {
                tabla.innerHTML += `
                    <tr>
                        <td><img src="${item.imagen}"></td>
                        <td>${item.nombre}</td>
                        <td>${item.abreviatura}</td>
                        <td>${item.numero}</td>
                        <td>${item.anio}</td>
                        <td>${item.cantidad}</td>
                        <td>${item.estado}</td>
                        <td>
                            <button class="btnEditar" onclick="editar(${index})">Editar</button>
                            <button class="btnEliminar" onclick="eliminar(${index})">Eliminar</button>
                            <button class="btnWhats" onclick="whatsapp(${index})">WhatsApp</button>
                        </td>
                    </tr>
                `;
            }
        });
    }

    function agregar() {
        let nombre = document.getElementById("nombre").value;
        let abreviatura = document.getElementById("abreviatura").value;
        let numero = document.getElementById("numero").value;
        let anio = document.getElementById("anio").value;
        let cantidad = document.getElementById("cantidad").value;
        let estado = document.getElementById("estado").value;
        let imagenFile = document.getElementById("imagen").files[0];

        if (!nombre || !abreviatura || !numero || !anio || !cantidad || !imagenFile) {
            alert("Complete todos los campos.");
            return;
        }

        let reader = new FileReader();
        reader.onload = () => {
            registros.push({
                nombre,
                abreviatura,
                numero,
                anio,
                cantidad,
                estado,
                imagen: reader.result
            });

            guardarLocal();
            mostrarTabla();

            document.getElementById("nombre").value = "";
            document.getElementById("abreviatura").value = "";
            document.getElementById("numero").value = "";
            document.getElementById("anio").value = "";
            document.getElementById("cantidad").value = "";
            document.getElementById("estado").value = "Disponible";
            document.getElementById("imagen").value = "";
        };

        reader.readAsDataURL(imagenFile);
    }

    function eliminar(index) {
        registros.splice(index, 1);
        guardarLocal();
        mostrarTabla();
    }

    function editar(index) {
        let pass = prompt("Ingrese la contraseña para editar:");

        if (pass !== PASSWORD) {
            alert("Contraseña incorrecta.");
            return;
        }

        indiceEditar = index;
        let item = registros[index];

        document.getElementById("editNombre").value = item.nombre;
        document.getElementById("editAbreviatura").value = item.abreviatura;
        document.getElementById("editNumero").value = item.numero;
        document.getElementById("editAnio").value = item.anio;
        document.getElementById("editCantidad").value = item.cantidad;
        document.getElementById("editEstado").value = item.estado;

        document.getElementById("modalEditar").style.display = "flex";
    }

    function guardarEdicion() {
        registros[indiceEditar].nombre = document.getElementById("editNombre").value;
        registros[indiceEditar].abreviatura = document.getElementById("editAbreviatura").value;
        registros[indiceEditar].numero = document.getElementById("editNumero").value;
        registros[indiceEditar].anio = document.getElementById("editAnio").value;
        registros[indiceEditar].cantidad = document.getElementById("editCantidad").value;
        registros[indiceEditar].estado = document.getElementById("editEstado").value;

        guardarLocal();
        mostrarTabla();
        cerrarModal();
    }

    function cerrarModal() {
        document.getElementById("modalEditar").style.display = "none";
    }

    function whatsapp(index) {
        let item = registros[index];
        let mensaje = `Hola, quiero solicitar esta publicación:
📘 *${item.nombre}*
Abrev: ${item.abreviatura}
Número: ${item.numero}
Año: ${item.anio}
Estado: ${item.estado}`;

        let telefono = "59170000000"; // Cambia a tu número
        let url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;

        window.open(url, "_blank");
    }

    mostrarTabla();
</script>

</body>
</html>
