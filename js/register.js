async function register() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  // Validación básica
  if (!name || !email || !password) {
    alert("Completa todos los campos");
    return;
  }

  try {
    const res = await fetch(
      "https://backend-vet-lf8c.onrender.com/api/users",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      }
    );

    const data = await res.json();
    console.log("REGISTER RESPONSE:", data);

    if (!res.ok) {
      alert(data.msg || "Error al registrar usuario");
      return;
    }

    alert("Usuario creado correctamente ✅");
    window.location.href = "login.html";

  } catch (error) {
    console.error("REGISTER ERROR:", error);
    alert("Error de conexión con el servidor");
  }
}
