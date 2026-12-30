# NexoVital — Documento de Diseño Detallado (DDD)

> **Práctica 2: Tu primera startup digital**  
> **Autor:** Jorge Guerrero Gil (Modalidad Individual)  
> **URL Pública (GitHub Pages):** https://jorge-guerrero-gil.github.io/NexoVital/  
> **Repositorio:** https://github.com/jorge-guerrero-gil/NexoVital  

---

## 1. Diseño del producto

**NexoVital** nace como evolución empresarial de la investigación académica realizada en la Práctica 1 sobre **robótica asistida y Esclerosis Lateral Amiotrófica (ELA)**.

* **Producto principal:** **NexoCore Hub & EyeLink**, un ecosistema modular compuesto por una unidad central de procesamiento local (domótica accesible y *Voice Banking*) y un módulo acoplable de seguimiento ocular infrarrojo (*eye-tracking*).
* **Problema que resuelve:** En la ELA, las facultades cognitivas permanecen intactas mientras se pierde progresivamente la capacidad motora. Las familias se enfrentan a dispositivos aislados, costes elevados y largos plazos administrativos para conseguir ayudas técnicas que quedan obsoletas al cambiar de fase clínica.
* **Necesidades del usuario:** Mantener la comunicación, la identidad vocal, el control del entorno doméstico y la privacidad de los datos médicos, aliviando a su vez la sobrecarga física y emocional del cuidador.
* **Propuesta de valor:**
  * Plataforma modular evolutiva desde la fase inicial hasta la avanzada.
  * Procesamiento **100% local** (sin dependencia obligatoria de la nube, latencia cero y máxima privacidad).
  * Modelo de negocio **Hardware-as-a-Service** (suscripción flexible en lugar de una gran inversión inicial).

---

## 2. Mapa de navegación (Sitemap)

```text
index.html (Landing Page)
├── public/product.html         (Producto estrella, arquitectura modular y planes)
├── public/about.html           (Historia, misión, visión, objetivos y estructura)
├── public/team.html            (Organigrama corporativo)
│   └── public/jorge-guerrero.html  (Página personal, bio, CV y foto real)
├── public/partners.html        (Ecosistema de 4 socios reales con enlaces)
├── public/contact.html         (Formulario con validación JS en cliente)
└── public/legal.html           (FAQ interactivo, aviso legal, privacidad y condiciones)

```

---

## 3. Criterios de asignación de roles (Modalidad individual)

Al haberse realizado la Práctica 1 de forma individual, todos los roles clave de la startup han sido asumidos por **Jorge Guerrero Gil**, adaptando el alcance a una única persona:

| Rol | Responsabilidades asumidas | Justificación |
| :--- | :--- | :--- |
| **CEO & CPO** | Visión estratégica, propuesta de valor, definición del producto *NexoCore Hub* y modelo de suscripción. | Conocimiento del sector tras la investigación de la Práctica 1 y enfoque en impacto humano. |
| **CTO & UX/UI Lead** | Arquitectura del repositorio, desarrollo en HTML/CSS/JS, diseño accesible de alto contraste y control de versiones en Git. | Formación en Desarrollo de Aplicaciones Web (DAW) e Ingeniería Informática. |
| **COO, CMO & CFO** | Planificación incremental por commits, selección de socios del sector, comunicación y estructura de planes. | Capacidad de organización y análisis de viabilidad económica. |

---

## 4. Tecnologías utilizadas

* **HTML5 semántico:** Estructuración clara de encabezados, navegación, secciones, formularios y accesibilidad (`alt`, `aria-label`, `role="alert"`).
* **CSS3 modular (`css/global.css` y `css/pages.css`):** Uso de variables CSS (`:root`), Flexbox, CSS Grid y *media queries* para garantizar un diseño adaptable (*responsive*) y coherente entre todas las páginas.
* **JavaScript (ES6) en lado cliente (`js/main.js`):** Implementación del menú móvil desplegable, validación del formulario de contacto con retroalimentación visual y acordeón interactivo para el apartado de Preguntas Frecuentes (FAQ).
* **Git y GitHub Pages:** Control de versiones incremental y despliegue estático continuo.

**Principales aprendizajes:** Organización de un sitio multipágina con rutas relativas correctas entre la raíz (`index.html`) y `public/`, diseño modular de hojas de estilo compartidas y gestión de conflictos/fusiones en Git.

---

## 5. Selección de socios y ecosistema

Se han incluido cuatro organizaciones reales directamente vinculadas al ámbito de la robótica asistida y la ELA:

1. **Tobii Dynavox** (`https://www.tobiidynavox.com`): Referente mundial en seguimiento ocular y comunicación aumentativa (CAA).
2. **Kinova Robotics** (`https://www.kinovarobotics.com`): Pioneros en brazos robóticos ligeros acoplables a sillas de ruedas.
3. **Fundación Francisco Luzón** (`https://ffluzon.org`): Entidad española dedicada a mejorar la calidad de vida de las personas con ELA y apoyar la investigación.
4. **adELA** (`https://adelaweb.org`): Asociación Española de ELA, clave en la atención directa, logopedia, fisioterapia y préstamo de ayudas técnicas.

---

## 6. Descripción del trabajo realizado

El proyecto se estructuró siguiendo la arquitectura recomendada para sitios estáticos en GitHub Pages (`index.html` en raíz, páginas secundarias en `public/`, estilos en `css/`, scripts en `js/` e imágenes en `images/`). El desarrollo se realizó de forma incremental mediante cuatro commits diferenciados:

1. **Commit 1:** Configuración inicial (`.gitignore`), estilos globales (`css/global.css`) y *Landing Page* (`index.html`).
2. **Commit 2:** Estilos interiores (`css/pages.css`) y secciones de negocio (`public/product.html`, `public/about.html`, `public/partners.html`).
3. **Commit 3:** Organigrama (`public/team.html`), perfil personal (`public/jorge-guerrero.html`), formulario de contacto (`public/contact.html`), FAQ/legal (`public/legal.html`) e interactividad (`js/main.js`).
4. **Commit 4:** Página `404.html`, licencia (`LICENSE`) y redacción del Documento de Diseño Detallado (`README.md`).

---

## 7. Problemas encontrados durante el desarrollo

* **Ruta de `index.html` en el primer commit:** Al crear el archivo inicialmente fuera de la raíz, Git devolvió un error `pathspec 'index.html' did not match any files`. Se resolvió ubicándolo en el nivel raíz del repositorio.
* **Autenticación HTTPS en GitHub:** GitHub rechazó el `git push` inicial por autenticación obsoleta por contraseña. Se solucionó actualizando las credenciales mediante *Git Credential Manager*.
* **Estado `MERGING` tras `git pull`:** Al existir un `README.md` inicial en el repositorio remoto, fue necesario integrar ambos historiales con `git pull origin main --allow-unrelated-histories` y confirmar el *merge* antes de volver a hacer `push`.
* **Rutas relativas en subcarpetas:** Al estar las páginas secundarias dentro de `public/`, se cuidó el uso de `../` en todos los enlaces hacia `index.html`, `css/`, `js/` e `images/` para evitar enlaces rotos en GitHub Pages.