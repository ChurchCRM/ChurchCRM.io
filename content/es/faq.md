---
title: "Preguntas Frecuentes"
description: "Preguntas comunes sobre instalación, acceso, solución de problemas y buenas prácticas de ChurchCRM."
date: "2026-03-16"
lastmod: "2026-11-28"
layout: faq
faqs:
  - q: "¿ChurchCRM realmente es gratis y de código abierto?"
    a: >-
      ChurchCRM es software libre y de código abierto bajo la licencia MIT, sin cuotas de licencia ni de suscripción.

  - q: "¿Necesito mi propio servidor, o puedo instalar ChurchCRM en mi computadora local?"
    a: >-
      Puedes alojar ChurchCRM por tu cuenta o elegir un proveedor independiente. El proyecto no ofrece alojamiento administrado. El costo depende del proveedor y el plan, y una cuenta compatible existente puede evitar gastos adicionales. La capacidad depende del tamaño de la congregación, el uso, la configuración y los recursos del alojamiento. requisitos del sistema: <https://docs.churchcrm.io/installation/system-requirements>. Para alojamiento compartido, usa Softaculous: <https://docs.churchcrm.io/installation/softaculous>. Para un VPS, Docker Compose es la vía estándar: <https://docs.churchcrm.io/installation/docker>

  - q: "¿Dónde puedo probar ChurchCRM antes de instalarlo?"
    a: >-
      Softaculous crea para cada visitante una instancia privada y temporal con acceso completo de administrador. Explora todas las funciones con datos de ejemplo de más de 60 familias y más de 230 personas. [Softaculous](/es/demo.html)

  - q: "¿Cuáles son los requisitos del servidor?"
    a: >-
      requisitos del sistema: <https://docs.churchcrm.io/installation/system-requirements>

  - q: "¿Cuál es la forma más rápida de instalar ChurchCRM?"
    a: "Sigue la guía en [/es/install.html](/es/install.html). Si tu hosting ofrece Softaculous, normalmente es la opción más rápida."
  - q: "¿Cómo inicio sesión en una instalación nueva?"
    a: "Una instalación nueva crea un usuario administrador con nombre `admin` y contraseña `changeme`. Cambia la contraseña inmediatamente."
  - q: "Veo \"Too Many Redirects\" o errores de API. ¿Qué reviso?"
    a: "Primero verifica que Apache mod_rewrite esté habilitado y que las reglas de reescritura estén correctas."
  - q: "¿Cómo soluciono un Error Interno del Servidor (500)?"
    a: "Revisa permisos de archivos y logs del servidor. Guía oficial: https://docs.churchcrm.io/administration/troubleshooting#500-internal-server-error"
  - q: "¿Cómo habilito depuración y registros?"
    a: "Activa los logs de la aplicación en Configuración del sistema y aumenta el reporte de errores de PHP durante el diagnóstico."
  - q: "¿Cómo agrego un logo o membrete personalizado sin riesgos?"
    a: "Sube tu archivo al directorio Images y configura esa ruta en ajustes de reportes. Evita reemplazar archivos predeterminados para no perder cambios en actualizaciones."
  - q: "¿Dónde pido ayuda o reporto problemas?"
    a: >-
      La mayoría de las preguntas en Discord se responden en cuestión de horas. [Discord](https://discord.gg/tuWyFzj3Nj) · [GitHub Issues](https://github.com/ChurchCRM/CRM/issues) · [Informa de vulnerabilidades en privado mediante GitHub Security Advisories](https://github.com/ChurchCRM/CRM/security/advisories/new). Solo se admite la última versión. Las correcciones de seguridad llegan en nuevas versiones. Las versiones anteriores siguen disponibles sin parches ni correcciones retroactivas.
  - q: "¿Qué cambió en ChurchCRM 7.x?"
    a: "La mayor novedad es una interfaz completamente rediseñada en 7.1.0 (Tabler/Bootstrap 5), modo oscuro, sistema de plugins, mapas con OpenStreetMap sin clave de API y soporte para 50 idiomas."

  - q: "¿Necesito una clave de API de Google Maps?"
    a: "No. Los mapas usan OpenStreetMap y Leaflet — no se necesita ninguna clave de API."

  - q: "¿Puedo ampliar ChurchCRM con plugins?"
    a: "Sí. ChurchCRM incluye un ecosistema de plugins con un registro comunitario para instalar plugins aprobados directamente desde el panel de administración."

  - q: "¿Hay modo oscuro?"
    a: "Sí. Cada usuario puede activar el modo oscuro individualmente en Mi Configuración → Tema."

  - q: "¿Cómo actualizo de 6.x a 7.x?"
    a: "Haz una copia de seguridad de la base de datos, reemplaza los archivos de la aplicación con el nuevo paquete y visita el sitio. La migración de la base de datos se ejecuta automáticamente al iniciar."

  - q: "¿Dónde se guardan los datos de nuestra congregación?"
    a: >-
      Los registros se guardan en tu instalación. El proyecto no recopila datos de la congregación de forma centralizada. Las integraciones que configura un administrador pueden transmitir datos a sus proveedores. La aplicación envía a PostHog de forma predeterminada informes de errores, eventos de instalación y actualización e información del sistema. Las vistas de página solo se envían si un administrador elige el nivel Full. Los datos de la iglesia nunca se envían.


---

Respuestas rápidas para las preguntas más comunes sobre configuración, operación y solución de problemas en ChurchCRM.
