const API = "http://localhost:3000/empleados";
let modal;

document.addEventListener("DOMContentLoaded", () => {
  modal = new bootstrap.Modal(document.getElementById("modalEditar"));
  cargar();
});

async function cargar() {
  const res = await fetch(API);
  const data = await res.json();

  tabla.innerHTML = "";

  data.forEach(e => {
    tabla.innerHTML += `
      <tr>
        <td>${e.nombre}</td>
        <td>${e.edad}</td>
        <td>$${e.salario}</td>
        <td>${e.correo}</td>
        <td>
          <span class="badge ${e.activo ? "bg-success" : "bg-secondary"}">
            ${e.activo ? "Activo" : "Inactivo"}
          </span>
        </td>
        <td>
          <button class="btn btn-sm btn-outline-primary"
            onclick='editar(${JSON.stringify(e)})'>✏️</button>
          <button class="btn btn-sm btn-outline-danger"
            onclick="eliminar(${e.id})">🗑</button>
        </td>
      </tr>`;
  });
}

async function crearEmpleado() {
  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nombre: nombre.value,
      edad: edad.value,
      salario: salario.value,
      correo: correo.value,
      activo: activo.checked
    })
  });
  cargar();
}

async function eliminar(id) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  cargar();
}

function editar(e) {
  editId.value = e.id;
  editNombre.value = e.nombre;
  editEdad.value = e.edad;
  editSalario.value = e.salario;
  editCorreo.value = e.correo;
  editActivo.checked = e.activo;
  modal.show();
}

async function guardarEdicion() {
  await fetch(`${API}/${editId.value}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nombre: editNombre.value,
      edad: editEdad.value,
      salario: editSalario.value,
      correo: editCorreo.value,
      activo: editActivo.checked
    })
  });
  modal.hide();
  cargar();
}
async function logout() {
  await fetch("http://localhost:3000/auth/logout", {
    method: "POST",
    credentials: "include"
  });

  window.location.href = "login.html";
}
