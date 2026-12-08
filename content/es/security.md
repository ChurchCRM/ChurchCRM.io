---
title: "Política de seguridad"
description: "Cómo informar de vulnerabilidades en ChurchCRM y seguir los avisos sobre parches de seguridad y divulgaciones de CVE."
date: "2026-04-23"
lastmod: "2026-12-08"
---

## Mantente al tanto

Publicamos anuncios de parches de seguridad, divulgaciones de CVE y avisos de actualizaciones de dependencias en el canal **#security** de nuestro servidor de Discord.

**[Únete a Discord](https://discord.gg/tuWyFzj3Nj)** y sigue **#security** para recibir los avisos.

Evita enviar mensajes directos a los responsables del proyecto sobre problemas de seguridad, publicar detalles de vulnerabilidades en otros canales de Discord o preguntar en público por vulnerabilidades que aún no se hayan divulgado. El canal #security es de solo lectura y se reserva para avisos.

---

## Cómo informar de una vulnerabilidad

Usa la función privada de [avisos de seguridad](https://github.com/ChurchCRM/CRM/security/advisories/new) de GitHub para informar de problemas que un atacante podría aprovechar. **No abras una incidencia pública en GitHub para informar de una vulnerabilidad**. Una divulgación pública daría tiempo a los atacantes para aprovechar el problema antes de que haya una corrección.

Usa los avisos de seguridad para informar de casos como estos:

- **Secuencias de comandos entre sitios (XSS)** — inyección de scripts maliciosos
- **Inyección SQL** — acceso no autorizado a la base de datos
- **Elusión de autenticación o autorización** — acceso a datos sin los permisos necesarios
- **Secuestro de sesión** — robo o manipulación de sesiones de usuario
- **Ejecución remota de código** — ejecución de código arbitrario en el servidor
- **Exposición de datos confidenciales** — filtración de contraseñas, información personal o datos financieros
- **Falsificación de peticiones entre sitios (CSRF)** — provocar que un usuario realice acciones involuntarias

Incluye en el informe:

- Descripción de la vulnerabilidad y su posible impacto
- Pasos para reproducirla
- Versiones afectadas
- Detalles del entorno y la configuración
- Prueba de concepto, si está disponible

Confirmaremos la recepción en un plazo de **una semana** y te mantendremos al tanto del calendario previsto para la corrección.

Si tienes dudas sobre si un problema afecta a la seguridad, usa el aviso privado por precaución.

---

## Errores que no afectan a la seguridad

Si el error no supone un riesgo de seguridad, usa [GitHub Issues](https://github.com/ChurchCRM/CRM/issues):

- Problemas de interfaz o visualización
- Funciones que no se comportan como se espera
- Mensajes de error o cierres inesperados sin repercusiones para la seguridad
- Problemas de rendimiento
- Errores en la documentación
- Problemas de instalación o actualización

---

## Versiones compatibles

Solo se ofrece soporte para la versión más reciente de ChurchCRM. Las correcciones de seguridad se publican en versiones nuevas. Las versiones anteriores siguen disponibles sin parches ni correcciones adaptadas. Consulta los [requisitos del sistema](https://docs.churchcrm.io/installation/system-requirements) antes de actualizar.

---

## Buenas prácticas de seguridad

ChurchCRM debe **funcionar únicamente mediante HTTPS**. Si no tienes un certificado SSL, [Let’s Encrypt](https://letsencrypt.org/) ofrece certificados gratuitos para cualquier dominio.

¿Ejecutas ChurchCRM en tu propio servidor? La guía [Cómo proteger tu instalación](https://docs.churchcrm.io/installation/securing-your-installation) explica cómo publicarlo en internet de forma segura: HTTPS público con el inicio de sesión integrado, una barrera previa como Cloudflare Access o una VPN, y por qué es importante mantener la instalación actualizada, ya que las correcciones de seguridad solo llegan a la versión más reciente.

---

## Pruebas en entornos de demostración

No realices pruebas de seguridad en los entornos de demostración de ChurchCRM. La demostración solo sirve para evaluar el producto. Haz las pruebas en una instalación local propia o en tu entorno de preproducción.

---

## Seguridad para colaboradores

El [repositorio del proyecto en GitHub](https://github.com/ChurchCRM/CRM) documenta las buenas prácticas de seguridad para colaboradores, incluido el cumplimiento de la política de seguridad de contenido (CSP).

---

## Contacto

- **Informes de seguridad** — [aviso de seguridad en GitHub](https://github.com/ChurchCRM/CRM/security/advisories/new)
- **#security en Discord** — [discord.gg/tuWyFzj3Nj](https://discord.gg/tuWyFzj3Nj), solo para avisos
- **Consultas generales** — [info@churchcrm.io](mailto:info@churchcrm.io)
