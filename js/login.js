async function login() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email || !password) {
    alert("Completa todos los campos");
    return;
  }

  try {
    const res = await fetch(
      "https://backend-vet-lf8c.onrender.com/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      }
    );

    const data = await res.json();
    console.log("LOGIN RESPONSE:", data);

    if (!res.ok) {
      alert(data.msg || "Credenciales inválidas");
      return;
    }

    // Guardar token
    localStorage.setItem("token", data.token);

    // Redirigir
    window.location.href = "patients.html";

  } catch (error) {
    console.error("Error en fetch login:", error);
    alert("No se pudo conectar con el servidor");
  }
}
