async function login() {
  alert("login ejecutado");

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const res = await fetch(
    "https://backend-vet-lf8c.onrender.com/api/auth/login",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    }
  );

  const data = await res.json();
  console.log("LOGIN RESPONSE:", data);

  if (!res.ok) {
    alert(data.msg || "Credenciales incorrectas");
    return;
  }

  if (!data.token) {
    alert("Login OK pero sin token (error backend)");
    return;
  }

  localStorage.setItem("token", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));

  window.location.href = "patients.html";
}
