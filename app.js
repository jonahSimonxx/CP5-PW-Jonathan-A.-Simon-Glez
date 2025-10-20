const { createApp } = Vue;

createApp({
    data() {
        return {
            nuevoEstudiante: {
                nombre: '',
                apellidos: '',
                ci: '',
                nuevoIngreso: false
            },
            estudiantes: []
        }
    },
    methods: {
        validarNombreApellido(texto) {
            // Permite letras, tildes, diéresis, espacios y guiones
            const regex = /^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s\-]+$/;
            return regex.test(texto);
        },
        
        validarCI(ci) {
            const regex = /^\d+$/;
            return regex.test(ci) && ci.length == 11;
        },
        
        agregarEstudiante() {
            if (!this.nuevoEstudiante.nombre || 
                !this.nuevoEstudiante.apellidos || 
                !this.nuevoEstudiante.ci) {
                alert('Por favor, complete todos los campos');
                return;
            }
            
            if (!this.validarNombreApellido(this.nuevoEstudiante.nombre)) {
                alert('El nombre solo puede contener letras, tildes, diéresis o guiones');
                return;
            }
            
            if (!this.validarNombreApellido(this.nuevoEstudiante.apellidos)) {
                alert('Los apellidos solo pueden contener letras, tildes, diéresis o guiones');
                return;
            }
            
            if (!this.validarCI(this.nuevoEstudiante.ci)) {
                alert('El CI solo puede contener números (son 11 dígitos)');
                return;
            }

            this.estudiantes.push({
                nombre: this.nuevoEstudiante.nombre,
                apellidos: this.nuevoEstudiante.apellidos,
                ci: this.nuevoEstudiante.ci,
                nuevoIngreso: this.nuevoEstudiante.nuevoIngreso
            });

            this.nuevoEstudiante = {
                nombre: '',
                apellidos: '',
                ci: '',
                nuevoIngreso: false
            };
        }
    }
}).mount('body');