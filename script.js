
// --- LOGIN ---
document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const usuario = document.getElementById("usuario").value;
            const contraseña = document.getElementById("contraseña").value;

            if (usuario === "admin" && contraseña === "1234") {
                window.location.href = "registro.html";
            } else {
                document.getElementById("mensaje").textContent = "Usuario o contraseña incorrectos.";
            }
        });
    }

    // --- REGISTRO ---
    const registroForm = document.getElementById("registroForm");
    if (registroForm) {
        registroForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const tipo = document.getElementById("tipo").value;
            const placa = document.getElementById("placa").value.toUpperCase();

            const regexCarro = /^[A-Z]{3}[0-9]{3}$/;
            const regexMoto = /^[A-Z]{3}[0-9]{2}[A-Z]{1}$/;

            if (
                (tipo === "carro" && regexCarro.test(placa)) ||
                (tipo === "moto" && regexMoto.test(placa))
            ) {
                const horaEntrada = new Date().getTime();
                localStorage.setItem(placa, horaEntrada);
                document.getElementById("mensajeRegistro").textContent = "Vehículo registrado correctamente.";
            } else {
                document.getElementById("mensajeRegistro").textContent = "Formato de placa incorrecto.";
            }
        });
    }

    // --- SALIDA ---
    const salidaForm = document.getElementById("salidaForm");
    if (salidaForm) {
        salidaForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const placa = document.getElementById("placaSalida").value.toUpperCase();
            const horaEntrada = localStorage.getItem(placa);

            if (!horaEntrada) {
                document.getElementById("resultado").textContent = "Vehículo no encontrado.";
                return;
            }

            const horaSalida = new Date().getTime();
            const minutos = Math.ceil((horaSalida - horaEntrada) / 60000);
            const total = minutos * 120;

            document.getElementById("resultado").textContent =
                `Tiempo: ${minutos} min | Total a pagar: $${total}`;

            localStorage.removeItem(placa);
        });
    }
});
