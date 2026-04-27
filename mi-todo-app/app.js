$(document).ready(function() {

    // Botón agregar
    $('#btn-agregar').on('click', function() {
        agregarTarea()
    })

    // Agregar tarea al presionar ENTER
    $('#input-tarea').on('keydown', function(enter) {
        if(enter.key === 'Enter') {
            agregarTarea()
        }
    })

    // Función agregar tarea
    function agregarTarea() {
        const texto = $('#input-tarea').val().trim()

        if(texto === '') {
            $('#mensaje-error').show()
            return
        } else {
            $('#mensaje-error').hide()
        }

        // Crear HTML del nuevo item
        const nuevaTarea = '<li class="item-tarea">' +
                            '<input type="checkbox" class="form-check-input check-tarea">' +
                            '<span class="texto-tarea">' + texto + '</span>' +
                            '<button class="btn-eliminar">✕</button>' +
                           '</li>'

        // Agregar a la lista
        $('#lista-tareas').append(nuevaTarea)

        // Limpiar input
        $('#input-tarea').val('')
        $('#input-tarea').focus()

        // Ocultar mensaje vacío
        $('#estado-vacio').hide()

        // Actualizar contador
        actualizarContador()
    }

    // Checkbox completar tarea
    $(document).on('change', '.check-tarea', function() {
        $(this).closest('.item-tarea').toggleClass('completada')
        actualizarContador()
    })

    // Botón eliminar
    $(document).on('click', '.btn-eliminar', function() {
        $(this).closest('.item-tarea').remove()

        if($('.item-tarea').length === 0) {
            $('#estado-vacio').show()
        }

        actualizarContador()
    })

    // Función actualizar contador
    function actualizarContador() {
        const total = $('.item-tarea').length
        const completadas = $('.item-tarea.completada').length
        const pendientes = total - completadas

        $('#contador').text(total + ' tareas · ' + pendientes + ' pendientes')
    }

})