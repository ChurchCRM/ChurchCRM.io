---
title: "Dónde alojar ChurchCRM"
description: "Los lugares donde puede funcionar ChurchCRM, en palabras sencillas: pruebe la demostración, instale con un clic, deje que un servicio lo configure por usted, alojamiento gratuito para iglesias sin fines de lucro, o su propio servidor."
date: "2026-12-06"
lastmod: "2026-12-28"
keywords: "alojamiento ChurchCRM, instalar ChurchCRM, Softaculous, PikaPods, RepoCloud, Weeny Cloud, alojamiento gratuito para organizaciones sin fines de lucro, Docker"
---

ChurchCRM es software gratuito y de código abierto (licencia MIT). No cuesta nada descargarlo ni usarlo, en 50 idiomas, para sus personas, familias, grupos, eventos, asistencia, donaciones y control financiero.

Lo que su iglesia necesita es un lugar donde pueda funcionar. Ese lugar suele costar unos pocos dólares al mes. Esta página enumera las opciones, de la más fácil a la más avanzada.

## La respuesta corta

Si su iglesia no tiene personal técnico, empiece con PikaPods o, si ya paga por alojamiento web, con Softaculous. Ambos ponen ChurchCRM en marcha con muy poco trabajo de su parte.

| Opción | Ideal para | Costo | Quién se ocupa del servidor |
| --- | --- | --- | --- |
| Softaculous | Iglesias que ya pagan por alojamiento web | Incluido con su alojamiento | Su compañía de alojamiento |
| PikaPods | Funcionar de inmediato, sin servidor que atender | Desde US$2.35 al mes | PikaPods |
| RepoCloud | Su propio servidor, con la instalación hecha por usted | Vea los precios actuales en RepoCloud | Usted |
| Weeny Cloud | Una puesta en marcha con un clic en un servidor pequeño propio, con una breve configuración por terminar | US$8 al mes por el plan de 4 GB | Usted |
| InterServer | Iglesias sin fines de lucro verificadas en los Estados Unidos | Cuenta de alojamiento gratuita; el nombre de dominio va aparte | InterServer |
| Docker | Iglesias con alguien que pueda atender un servidor | El costo de su servidor | Usted |
| Su propio servidor (VPS) | Control total sobre la configuración | El costo de su servidor | Usted |

---

## Empiece con la demostración

Antes de elegir un alojamiento, pruebe la **[demostración en vivo](/es/demo.html)**. Crea una copia privada y temporal de ChurchCRM solo para usted, llena de información inventada, para que pueda explorar y ver cómo el software se ajusta a su iglesia. Nada que instalar y nada que pagar.

---

## La manera fácil: un clic

Estos servicios ponen ChurchCRM en marcha por usted con muy poco trabajo. Ellos configuran la base de datos, así que no hay ninguna pantalla donde tenga que escribir los datos de la base de datos.

### Softaculous

Si su iglesia ya paga por alojamiento web, compruebe si su panel de control incluye **Softaculous**, un instalador de un clic presente en muchas cuentas de alojamiento.

Softaculous ofrece la versión actual de ChurchCRM. Usted completa un formulario corto, y él configura los archivos y la base de datos (el lugar donde ChurchCRM guarda la información de su iglesia) por usted. La [guía de instalación con Softaculous](https://docs.churchcrm.io/installation/softaculous) lo explica paso a paso.

### PikaPods

**[PikaPods](https://www.pikapods.com/apps/churchcrm)** es un servicio de alojamiento creado para software de código abierto como ChurchCRM. Empieza en US$2.35 al mes, y su copia está lista en aproximadamente un minuto.

<div style="border:1px solid rgba(21,25,30,0.15);border-radius:12px;padding:20px 24px;margin:16px 0 8px;max-width:560px">
<p style="margin:0 0 4px"><strong>PikaPods</strong></p>
<p style="margin:0 0 14px">Desde US$2.35 al mes. Su copia de ChurchCRM está lista en aproximadamente un minuto, y PikaPods se ocupa del servidor por usted.</p>
<a class="btn-ed" href="https://www.pikapods.com/apps/churchcrm">Abrir ChurchCRM en PikaPods</a>
</div>

PikaPods se ocupa del funcionamiento: las actualizaciones se prueban antes de llegar a su copia, y las copias de seguridad nocturnas pueden ir a un almacenamiento que usted controla una vez que las activa. Puede usar su propio nombre de dominio con un certificado de seguridad gratuito.

Le conviene a una iglesia que quiere ChurchCRM funcionando de inmediato, sin ningún servidor que atender.

---

## Que lo configuren en un servidor propio

### RepoCloud

**[RepoCloud](https://repocloud.io/details/churchcrm/)** le da a su iglesia su propio servidor privado pequeño, con acceso completo a él (SSH de root). El asistente de RepoCloud instala ChurchCRM en ese servidor por usted, siguiendo nuestra propia guía de instalación.

Después de la instalación, atender el servidor depende de usted. Le conviene a una iglesia que quiere su propio servidor y tiene a alguien que se siente cómodo atendiéndolo, pero prefiere no hacer la instalación por sí misma.

### Weeny Cloud

**[Weeny Cloud](https://weeny.cloud/deploy/churchcrm)** pone ChurchCRM en marcha en un servidor privado pequeño con un clic. El plan de 4 GB cuesta US$8 al mes, y los datos, la configuración y las fotos de su iglesia permanecen en su lugar cuando el servidor se reinicia.

La puesta en marcha instala hoy ChurchCRM 7.8.8, y actualizar a la versión actual desde ahí está soportado. Esta ruta sigue usando el asistente de configuración de ChurchCRM: la [receta de Weeny Cloud](https://weeny.cloud/recipes/churchcrm) recorre las pantallas, incluida dónde encontrar la contraseña de la base de datos que el asistente pide. Nuestra [guía de VPS y nube](https://docs.churchcrm.io/installation/vps-cloud) cubre esta configuración.

### InterServer

**[InterServer](https://www.interserver.net/webhosting/non-profit-hosting.html)** ofrece su alojamiento web estándar sin costo a las iglesias de los Estados Unidos que son organizaciones sin fines de lucro verificadas (501(c)(3)).

La oferta gratuita cubre la cuenta de alojamiento. Un nombre de dominio va aparte si su iglesia aún no tiene uno. Esté listo para mostrar una prueba del estado sin fines de lucro de su iglesia, y revise los requisitos de abajo antes de instalar.

---

## Ejecutarlo en su propio servidor

### Docker

ChurchCRM publica un paquete oficial de Docker, y la configuración que documentamos es una manera respaldada de ejecutar ChurchCRM para una iglesia real.

Usted proporciona algunos ajustes, y Docker crea la base de datos por usted a partir de esos ajustes. La [guía de Docker](https://docs.churchcrm.io/installation/docker) cubre la configuración. Nuestra [página de Docker](/es/docker.html) explica Docker en palabras claras y compara los proveedores por región con ejecutarlo usted mismo.

### Su propio servidor

También puede alquilar un servidor privado pequeño (a menudo llamado VPS) y seguir la [guía de instalación autohospedada](https://docs.churchcrm.io/installation/self-hosted).

Una vez que esté funcionando, la guía [Cómo proteger su instalación](https://docs.churchcrm.io/installation/securing-your-installation) explica cómo ponerlo en internet de forma segura.

---

## Lo que toda opción necesita

Sea cual sea la opción que elija, el lugar donde funciona ChurchCRM necesita:

- PHP 8.4 o más nuevo
- MySQL 8.4 o más nuevo, o MariaDB 10.11 o más nuevo

La lista completa está en la página de [requisitos del sistema](https://docs.churchcrm.io/installation/system-requirements). Si está consultando a una compañía de alojamiento antes de contratar, esas dos líneas son las preguntas que debe hacer.

¿Listo para instalar? La **[página de instalación](/es/install.html)** explica cada método, y la **[página de soporte](/support.html)** explica cómo obtener ayuda en el camino.
