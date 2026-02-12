const { createApp } = Vue

createApp({
    data() {
        return {
            nombre: 'Juan Jose Rios Lopez',
            presentacion: 'Desarrollador de Entornos Virtuales y Negocios Digitales. Especializado en la creación de experiencias visuales integrales, desde el diseño gráfico y la edición de post-producción hasta el modelado 3D y entornos interactivos. Mi enfoque combina la creatividad técnica con una visión estratégica digital',
            contacto: {
                email: 'juanrioslopez117@gmail.com',
                linkedin: 'https://www.linkedin.com/in/juan-jose-rios-lopez-6985443b0 ',
                telefono: '+52 477 537 1507',
                ubicacion: 'Leon, Guanajuato'
            },
            trabajosDiseno: [
                { 
                    id: 1, 
                    titulo: 'Ilustración ToonMe', 
                    desc: 'Ilustración digital estilo ToonMe basada en Master Chief (Halo). Ejercicio de line-art y sombreado vectorial.', 
                    imagen: 'imagenes/Actividad 6.- Creación de una ilustración ToonMe.png' 
                },
                { 
                    id: 2, 
                    titulo: 'Publicidad Movie Burguer', 
                    desc: 'Diseño publicitario conceptual. Creación de asset ilustrado y composición para redes sociales.', 
                    imagen: 'imagenes/HAMBRE.png' 
                },
                { 
                    id: 3, 
                    titulo: 'Diseño de Isotipo', 
                    desc: 'Desarrollo de símbolo minimalista basado en formas geométricas con estética futurista.', 
                    imagen: 'imagenes/Logotipo.png' 
                }
            ],
            trabajosModelado: [
    { 
        id: 1, 
        titulo: 'Personaje Felino Low-Poly', 
        software: 'Blender / Texturizado Manual', 
        desc: 'Modelado de personaje optimizado para videojuegos con aplicación de texturas pintadas a mano.',
        imagen: 'imagenes/Gato.png' 
    },
    { 
        id: 2, 
        titulo: 'Modelado de Producto: Lata', 
        software: 'Blender / Cycles', 
        desc: 'Ejercicio de modelado tipo Hard Surface con enfoque en la aplicación de materiales metálicos y mapeo de etiquetas.',
        imagen: 'imagenes/Lata.png' 
    },
    { 
        id: 3, 
        titulo: 'Estudio de Shaders y Materiales', 
        software: 'Blender / EEVEE', 
        desc: 'Prueba de renderizado explorando propiedades de reflexión, refracción, materiales dieléctricos y emisión de luz.',
        imagen: 'imagenes/materiales.png' 
    }
]
        }
    }
}).mount('#app')