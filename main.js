document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Lógica para Flexbox
    const contenedor = document.getElementById("contenedorCajas");
    if (contenedor) {
        const techs = [
            {n:"HTML", c:"#e76f51"}, 
            {n:"CSS", c:"#2a9d8f"}, 
            {n:"JS", c:"#e9c46a"}, 
            {n:"React", c:"#48cae4"}, 
            {n:"Git", c:"#6d6875"}, 
            {n:"DOM", c:"#f4a261"}
        ];
        
        const render = (lista) => {
            contenedor.innerHTML = lista.map(t => 
                `<div class="caja" style="background:${t.c}; padding:20px; color:white; border-radius:8px; margin:5px;">${t.n}</div>`
            ).join("");
        };
        
        render(techs);
        
        document.getElementById("btnOrdenar")?.addEventListener("click", () => 
            render([...techs].sort((a,b) => a.n.localeCompare(b.n)))
        );
        document.getElementById("btnReset")?.addEventListener("click", () => render(techs));
    }

    // 2. Lógica para Personas (Formulario y Tabla)
    const form = document.getElementById("formPersona");
    const cuerpoTabla = document.getElementById("cuerpoTabla");
    const mensajeError = document.getElementById("mensajeError");

    if (form && cuerpoTabla) {
        let personas = JSON.parse(localStorage.getItem('misPersonas')) || [];

        const calcularIMC = (peso, altura) => (peso / (altura * altura)).toFixed(2);

        const actualizarTabla = () => {
            cuerpoTabla.innerHTML = personas.map((p, i) => `
                <tr>
                    <td>${p.nombre}</td>
                    <td>${p.apellido}</td>
                    <td>${p.edad}</td>
                    <td>${p.altura}</td>
                    <td>${p.peso}</td>
                    <td>${p.imc}</td>
                    <td><button class="btn-eliminar" data-index="${i}">Eliminar</button></td>
                </tr>`).join("");
            localStorage.setItem('misPersonas', JSON.stringify(personas));
        };

        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const nombre = document.getElementById("nombre").value.trim();
            const apellido = document.getElementById("apellido").value.trim();
            const edad = parseInt(document.getElementById("edad").value);
            const altura = parseFloat(document.getElementById("altura").value);
            const peso = parseFloat(document.getElementById("peso").value);

            if (!nombre || !apellido || isNaN(edad) || isNaN(altura) || isNaN(peso) || edad <= 0 || altura <= 0 || peso <= 0) {
                mensajeError.style.display = "block";
                mensajeError.textContent = "Por favor, completá todos los campos correctamente.";
                return;
            }

            const imc = calcularIMC(peso, altura);

            personas.push({ nombre, apellido, edad, altura, peso, imc });
            actualizarTabla(); 
            form.reset();
            mensajeError.style.display = "none";
        });

        cuerpoTabla.addEventListener("click", (e) => {
            if (e.target.classList.contains("btn-eliminar")) {
                const index = e.target.getAttribute("data-index");
                personas.splice(index, 1);
                actualizarTabla();
            }
        });

        actualizarTabla();
    }
});

