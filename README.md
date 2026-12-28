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