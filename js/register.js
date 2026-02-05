console.log("register.js cargado");


async function register() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  console.log("CLICK EN REGISTRAR");

  if (!name || !email || !password) {
    alert("Completa todos los campos");
    return;
  }

  const res = await fetch(
    "https://backend-vet-lf8c.onrender.com/api/auth/register",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    }
  );

  const data = await res.json();

  if (!res.ok) {
    alert(data.msg || "Error al registrar");
    return;
  }

  alert("Usuario creado, ahora inicia sesión");
  window.location.href = "login.html";
}

