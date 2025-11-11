const getRestriccionesHTML = (smoke, pets) => {
    let html = '';

    if (smoke) {
        html += `
            <p class="text-success">
                <i class="fas fa-smoking"></i> Permitido fumar
            </p>
        `;
    } else {
        html += `
            <p class="text-danger">
                <i class="fas fa-smoking-ban"></i> No se permite fumar
            </p>
        `;
    }

    if (pets) {
        html += `
            <p class="text-success">
                <i class="fas fa-paw"></i> Mascotas permitidas
            </p>
        `;
    } else {
        html += `
            <p class="text-danger">
                <i class="fa-solid fa-ban"></i> No se permiten mascotas
            </p>
        `;
    }

    return html;
};

const renderizarPropiedades = (propiedades, contenedorId, limite) => {
    const contenedor = document.querySelector(`#${contenedorId} .row`);
    if (!contenedor) return;

    let html = '';

    for (let i = 0; i < propiedades.length && i < limite; i++) {
        const propiedad = propiedades[i];
        const restriccionesHTML = getRestriccionesHTML(propiedad.smoke, propiedad.pets);

        html += `
            <div class="col-md-4 mb-4">
                <div class="card">
                    <img
                        src="${propiedad.src}"
                        class="card-img-top"
                        alt="Imagen de la propiedad en ${propiedad.ubicacion}"
                    />
                    <div class="card-body">
                        <h5 class="card-title">
                            ${propiedad.nombre}
                        </h5>
                        <p class="card-text">
                            ${propiedad.descripcion}
                        </p>
                        <p>
                            <i class="fas fa-map-marker-alt"></i> ${propiedad.ubicacion}
                        </p>
                        <p>
                            <i class="fas fa-bed"></i> ${propiedad.habitaciones} Habitaciones |
                            <i class="fas fa-bath"></i> ${propiedad.habitaciones} Baños
                        </p>
                        <p><i class="fas fa-dollar-sign"></i> ${propiedad.costo.toLocaleString('es-CL')}</p>
                        ${restriccionesHTML}
                    </div>
                </div>
            </div>
        `;
    }

    contenedor.innerHTML = html;
};

document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;
    const pagina = path.substring(path.lastIndexOf('/') + 1);

    if (pagina === 'index.html' || pagina === '') {
        renderizarPropiedades(propiedades_venta, 'venta', 3);
        renderizarPropiedades(propiedades_alquiler, 'alquiler', 3);
    }

    if (pagina === 'propiedades_venta.html') {
        renderizarPropiedades(propiedades_venta, 'venta', propiedades_venta.length);
    }

    if (pagina === 'propiedades_alquiler.html') {
        renderizarPropiedades(propiedades_alquiler, 'alquiler', propiedades_alquiler.length);
    }
});