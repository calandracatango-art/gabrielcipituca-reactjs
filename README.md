Proyecto Final: Escuela de Música Gabriel Cipituca

Este proyecto es la entrega final del curso de React JS. Se trata de una Web App diseñada para la gestión de cursos musicales, permitiendo a los usuarios navegar por el catálogo, gestionar sus compras y finalizar el proceso de inscripción.

Enlace al Proyecto
Puedes ver la aplicación en vivo aquí: https://radiant-cendol-5ba04e.netlify.app

Tecnologías Utilizadas
Framework: React con Vite

Base de Datos: Firebase Firestore

Gestión de Estado: Context API

Enrutamiento: React Router DOM

Estilos: CSS Modules

Instalación y Ejecución Local
Para visualizar el proyecto en tu entorno de desarrollo, sigue estos pasos:

Clonar el repositorio:

Bash
git clone https://github.com/calandracatango-art/gabrielcipituca-reactjs.git
cd clases-guitarra
Instalar dependencias:

Bash
npm install
Configuración de Variables de Entorno:
Para ejecutar el proyecto localmente, es necesario crear un archivo .env en la raíz del proyecto con tus propias credenciales de Firebase. No compartas este archivo públicamente.

Plaintext
VITE_FIREBASE_API_KEY=tu_api_key_aqui
VITE_FIREBASE_AUTH_DOMAIN=tu_auth_domain_aqui
VITE_FIREBASE_PROJECT_ID=tu_project_id_aqui
VITE_FIREBASE_STORAGE_BUCKET=tu_storage_bucket_aqui
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_messaging_sender_id_aqui
VITE_FIREBASE_APP_ID=tu_app_id_aqui
Ejecutar el proyecto:

Bash
npm run dev
Visualización:
Una vez iniciado, abre tu navegador y dirígete a http://localhost:5173.

Desafíos y Aprendizajes
Gestión de estados: Implementación del carrito con persistencia en localStorage.

Navegación Dinámica: Uso de useParams y Firestore para el renderizado detallado de cada curso.

UX Optimizado: Implementación de estados de carga y manejo de errores para una navegación fluida.

Autor
Proyecto desarrollado por Gabriel Cipituca para el curso de React JS.
