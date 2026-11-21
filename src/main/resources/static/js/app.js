/**
 * Controlador Front-End (Vanilla JS) — Sistema El Chino (Web Design Engineer Skill)
 * - Gestión de Sidebar Izquierdo (#menuPrincipal), atajos de teclado y Drawer móvil.
 * - Panel flotante "Tweaks" (Tema Claro / Oscuro Linear, Densidad de tablas).
 * - Apertura y población dinámica de Modales de Edición en cada módulo.
 * - Selector dinámico de repuestos en FrmReparacion.
 */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Marcar enlace activo en el sidebar según la ruta actual
    const currentPath = window.location.pathname;
    document.querySelectorAll('#menuPrincipal .sidebar-link[data-path]').forEach(link => {
        const targetPath = link.getAttribute('data-path');
        if (targetPath && (currentPath === targetPath || currentPath.startsWith(targetPath + '/'))) {
            link.classList.add('active');
        }
    });

    // 2. Restaurar preferencias guardadas (Colapso, Tema, Densidad)
    if (localStorage.getItem('chinoSidebarCollapsed') === 'true') {
        document.body.classList.add('sidebar-collapsed');
    }
    setChinoTheme(localStorage.getItem('chinoTheme') || 'light');
    setChinoDensity(localStorage.getItem('chinoDensity') || 'comfort');

    // 3. Atajo de teclado Ctrl+B / Cmd+B para colapsar sidebar
    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'b') {
            e.preventDefault();
            toggleSidebarCollapse();
        }
    });
});

function toggleSidebarCollapse() {
    const collapsed = document.body.classList.toggle('sidebar-collapsed');
    localStorage.setItem('chinoSidebarCollapsed', collapsed);
}

function toggleSidebarMobile() {
    document.body.classList.toggle('sidebar-mobile-open');
}

function toggleTweaksPanel() {
    const panel = document.getElementById('tweaksPanel');
    if (panel) {
        panel.classList.toggle('open');
    }
}

function setChinoTheme(mode) {
    const isDark = mode === 'dark';
    document.body.classList.toggle('theme-dark', isDark);
    localStorage.setItem('chinoTheme', isDark ? 'dark' : 'light');
    const btnLight = document.getElementById('btnThemeLight');
    const btnDark = document.getElementById('btnThemeDark');
    if (btnLight && btnDark) {
        btnLight.classList.toggle('active', !isDark);
        btnDark.classList.toggle('active', isDark);
    }
}

function setChinoDensity(density) {
    const isCompact = density === 'compact';
    document.body.classList.toggle('density-compact', isCompact);
    localStorage.setItem('chinoDensity', isCompact ? 'compact' : 'comfort');
    const btnComfort = document.getElementById('btnDensityComfort');
    const btnCompact = document.getElementById('btnDensityCompact');
    if (btnComfort && btnCompact) {
        btnComfort.classList.toggle('active', !isCompact);
        btnCompact.classList.toggle('active', isCompact);
    }
}

/* ==========================================================================
   MODALES DE EDICIÓN DINÁMICA (Unidades, Fallas, Repuestos, Reparaciones, Usuarios)
   ========================================================================== */

/**
 * Abre el modal de edición completa de una Unidad (CUS03).
 */
function abrirModalEditarUnidad(btn) {
    const id = btn.getAttribute('data-id');
    const form = document.getElementById('formEditarUnidad');
    if (!form) return;
    form.action = '/unidades/' + id + '/actualizar';
    document.getElementById('editUnidadCodigo').value = btn.getAttribute('data-codigo') || '';
    document.getElementById('editUnidadPlaca').value = btn.getAttribute('data-placa') || '';
    document.getElementById('editUnidadMarca').value = btn.getAttribute('data-marca') || '';
    document.getElementById('editUnidadModelo').value = btn.getAttribute('data-modelo') || '';
    document.getElementById('editUnidadAnio').value = btn.getAttribute('data-anio') || '2022';
    document.getElementById('editUnidadKm').value = btn.getAttribute('data-km') || '0';
    document.getElementById('editUnidadEstado').value = btn.getAttribute('data-estado') || 'OPERATIVA';
    new bootstrap.Modal(document.getElementById('modalEditarUnidad')).show();
}

/**
 * Abre el modal de cambio rápido de estado operativo de Unidad con auditoría (QA-05).
 */
function abrirModalEstadoUnidad(btn) {
    const id = btn.getAttribute('data-id');
    const codigo = btn.getAttribute('data-codigo');
    const estado = btn.getAttribute('data-estado');
    const form = document.getElementById('formEstadoUnidad');
    if (!form) return;
    form.action = '/unidades/' + id + '/estado';
    document.getElementById('estadoUnidadTitulo').textContent = codigo;
    document.getElementById('selectNuevoEstadoUnidad').value = estado || 'OPERATIVA';
    new bootstrap.Modal(document.getElementById('modalEstadoUnidad')).show();
}

/**
 * Abre el modal de edición de un Repuesto en almacén (CUS08).
 */
function abrirModalEditarRepuesto(btn) {
    const id = btn.getAttribute('data-id');
    const form = document.getElementById('formEditarRepuesto');
    if (!form) return;
    form.action = '/repuestos/' + id + '/actualizar';
    document.getElementById('editRepSku').value = btn.getAttribute('data-sku') || '';
    document.getElementById('editRepNombre').value = btn.getAttribute('data-nombre') || '';
    document.getElementById('editRepCategoria').value = btn.getAttribute('data-categoria') || '';
    document.getElementById('editRepStock').value = btn.getAttribute('data-stock') || '0';
    document.getElementById('editRepMinimo').value = btn.getAttribute('data-minimo') || '5';
    document.getElementById('editRepPrecio').value = btn.getAttribute('data-precio') || '0.00';
    document.getElementById('editRepUnidad').value = btn.getAttribute('data-unidad') || 'UNIDAD';
    new bootstrap.Modal(document.getElementById('modalEditarRepuesto')).show();
}

/**
 * Abre el modal de priorización y cambio de estado de una Falla (CUS05).
 */
function abrirModalPriorizarFalla(btn) {
    const id = btn.getAttribute('data-id');
    const form = document.getElementById('formPriorizarFalla');
    if (!form) return;
    form.action = '/fallas/' + id + '/priorizar';
    document.getElementById('priorizarFallaTitulo').textContent = '#' + id + ' · ' + (btn.getAttribute('data-titulo') || '');
    document.getElementById('editFallaPrioridad').value = btn.getAttribute('data-prioridad') || 'MEDIA';
    document.getElementById('editFallaEstado').value = btn.getAttribute('data-estado') || 'REPORTADA';
    new bootstrap.Modal(document.getElementById('modalPriorizarFalla')).show();
}

/**
 * Abre el modal de verificación de calidad de una Reparación (CUS09).
 */
function abrirModalVerificarReparacion(btn) {
    const id = btn.getAttribute('data-id');
    const form = document.getElementById('formVerificarReparacion');
    if (!form) return;
    form.action = '/reparaciones/' + id + '/verificar';
    document.getElementById('verificarRepTitulo').textContent = '#' + id + ' · ' + (btn.getAttribute('data-unidad') || '');
    document.getElementById('editRepResultado').value = btn.getAttribute('data-resultado') || 'SATISFACTORIO';
    document.getElementById('editRepObservaciones').value = btn.getAttribute('data-obs') || '';
    new bootstrap.Modal(document.getElementById('modalVerificarReparacion')).show();
}

/**
 * Abre el modal de estado/desbloqueo de Usuario (CUS01).
 */
function abrirModalEstadoUsuario(btn) {
    const id = btn.getAttribute('data-id');
    const username = btn.getAttribute('data-username');
    const estadoActual = btn.getAttribute('data-estado');
    const form = document.getElementById('formEstadoUsuario');
    if (!form) return;
    form.action = '/usuarios/' + id + '/estado';
    document.getElementById('modalUsuarioNombre').textContent = username;
    document.getElementById('selectEstadoUsuario').value = estadoActual === 'ACTIVO' ? 'INACTIVO' : 'ACTIVO';
    new bootstrap.Modal(document.getElementById('modalEstadoUsuario')).show();
}

/* ==========================================================================
   SELECTOR DINÁMICO DE REPUESTOS EN REPARACIÓN (CUS08)
   ========================================================================== */
function agregarFilaRepuesto() {
    const contenedor = document.getElementById('contenedorRepuestos');
    const plantilla = document.getElementById('plantillaFilaRepuesto');
    if (!contenedor || !plantilla) return;
    const clon = plantilla.content.cloneNode(true);
    contenedor.appendChild(clon);
}

function eliminarFilaRepuesto(boton) {
    const fila = boton.closest('.fila-repuesto');
    if (fila) {
        fila.remove();
    }
}
