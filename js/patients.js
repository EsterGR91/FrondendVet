

const list = document.getElementById("list");

async function loadPatients() {
  try {
    const res = await fetch(`${API_URL}/patients`, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });

    const patients = await res.json();

    list.innerHTML = "";

    patients.forEach(p => {
      const li = document.createElement("li");
    li.innerHTML = `<strong>${p.name}</strong> <span>(${p.species})</span>`;
      list.appendChild(li);
    });

  } catch (error) {
    list.innerHTML = "<li>Error cargando pacientes</li>";
  }
}

function logout() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}

loadPatients();
