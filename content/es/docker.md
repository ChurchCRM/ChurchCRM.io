---
title: "ChurchCRM con Docker: instalación fácil, beneficios y proveedores"
description: "Ejecute ChurchCRM con Docker de forma sencilla. Guía en palabras claras: qué es Docker, beneficios y desventajas, y dos caminos: un proveedor confirmado o su propio servidor."
date: "2026-12-28"
lastmod: "2027-01-02"
layout: docker
keywords: "ChurchCRM Docker, software de gestión para iglesias Docker, Docker Compose, software para iglesias autoalojado, PikaPods, Elestio, hosting ChurchCRM"
faqs:
  - q: "¿Necesitamos entender Docker para usar ChurchCRM?"
    a: >-
      No, si elige un proveedor de hosting. Un proveedor como PikaPods ejecuta Docker por usted y usted solo inicia sesión en ChurchCRM. Ejecutarlo en su propio servidor sí requiere a alguien cómodo con un servidor, y nuestra guía de documentación lo acompaña paso a paso.
  - q: "¿ChurchCRM en Docker sigue siendo gratis?"
    a: >-
      El software es gratuito y de código abierto bajo la licencia MIT. El único costo es el lugar donde se ejecuta: el plan mensual de un proveedor o el servidor que usted alquile.
  - q: "¿Dónde viven los datos de nuestra iglesia?"
    a: >-
      Con un proveedor, en la copia de ChurchCRM que el proveedor ejecuta para usted. En su propio servidor, en ese servidor. En ambos casos los registros pertenecen a su iglesia y los administradores pueden exportarlo todo.
  - q: "¿Quién mantiene ChurchCRM actualizado?"
    a: >-
      Con un proveedor administrado, el proveedor se encarga de las actualizaciones. En su propio servidor, las actualizaciones son suyas: descarga la nueva imagen y reinicia, según la guía de Docker.
  - q: "¿Podemos pasar después de un proveedor a nuestro servidor, o al revés?"
    a: >-
      Sí. Sus datos se pueden exportar de un lugar y llevar al otro, así que la decisión no es permanente.
  - q: "¿Qué proveedor está más cerca de nuestra iglesia?"
    a: >-
      Elija la región más cercana a su congregación para que las páginas carguen rápido. PikaPods ubica las iglesias en EE. UU. o en la UE. Elestio ofrece muchas más regiones en numerosos proveedores de nube.
---

ChurchCRM es software de gestión para iglesias, gratuito y de código abierto, y Docker es una de las formas más populares de ejecutarlo. Esta página explica Docker en palabras claras, muestra los beneficios y las desventajas con honestidad, y le indica uno de dos caminos.

**La respuesta corta:** si su iglesia no tiene personal técnico, elija un proveedor de hosting que ejecute ChurchCRM con Docker por usted. Si alguien en su iglesia se siente cómodo con un servidor, ejecute nuestro paquete oficial de Docker en un servidor propio.

<div style="display:flex;flex-wrap:wrap;gap:12px;margin:20px 0 8px">
<a class="btn-ed" href="#provider">Usar un proveedor de hosting</a>
<a class="btn-ed" href="#own-server">Ejecutarlo en su propio servidor</a>
</div>

## Qué es Docker, en palabras claras

Piense en Docker como un contenedor de transporte para software. ChurchCRM, con todo lo que necesita para funcionar, viene empacado en una caja sellada (llamada imagen). Cualquier servidor que pueda abrir la caja ejecuta ChurchCRM de la misma manera, sin importar qué más haya en ese servidor.

No necesita saber cómo se construye la caja. El equipo de ChurchCRM publica la imagen oficial, llamada `churchcrm/crm`, en [Docker Hub](https://hub.docker.com/r/churchcrm/crm), junto con un archivo Compose listo que inicia ChurchCRM y su base de datos juntos.

## Por qué a las iglesias les gusta ejecutar ChurchCRM en Docker

- **El mismo resultado en todas partes.** Lo que funciona en un servidor funciona en otro, con menos sorpresas.
- **Sin pantalla de base de datos.** Usted completa unos pocos ajustes, Docker crea la base de datos con ellos y el asistente de configuración permanece cerrado.
- **Actualizaciones sencillas.** Para pasar a una nueva versión, descarga la nueva imagen y reinicia.
- **Fácil de mover.** Su iglesia puede empezar con un proveedor y pasar después a su propio servidor, o al revés.
- **Sus datos siguen siendo suyos.** Sus registros permanecen en una base de datos que su iglesia controla y puede exportar.

## Desventajas, con honestidad

- **Aun así necesita un lugar donde ejecutarlo.** Docker no es un servicio de hosting. Necesita un servidor propio o un proveedor que ejecute Docker por usted.
- **Las actualizaciones son suyas, salvo que un proveedor las administre.** En su propio servidor, alguien debe aplicar las actualizaciones y comprobar que las copias de seguridad funcionan.
- **En su propio servidor ayuda tener cierta comodidad técnica.** Un proveedor elimina esa necesidad.

## Dos formas de ejecutar ChurchCRM con Docker

| | Proveedor de hosting | Su propio servidor |
| --- | --- | --- |
| Ideal para | Iglesias sin personal técnico | Iglesias con alguien cómodo manejando un servidor |
| Quién configura Docker | El proveedor | Usted |
| Actualizaciones y copias de seguridad | El proveedor se encarga de las actualizaciones; en PikaPods, su iglesia conecta su almacenamiento y activa las copias de seguridad (vea cada proveedor abajo) | Trabajo suyo |
| Dónde empezar | [Proveedores abajo](#provider) | [Pasos con servidor propio](#own-server) |

<h2 id="provider">Camino 1: usar un proveedor de hosting con Docker</h2>

Estos proveedores han confirmado que ejecutan ChurchCRM con Docker, y las instalaciones realizadas con ellos ya aparecen en nuestros reportes de instalación. Son empresas independientes, y el proyecto ChurchCRM no ofrece hosting por sí mismo.

Despliegue cerca de su iglesia. Una región cercana hace que las páginas carguen más rápido para su personal y sus miembros, así que la región más cercana es el mejor punto de partida.

### PikaPods

**[PikaPods](https://www.pikapods.com/apps/churchcrm)** ejecuta ChurchCRM por usted y está disponible desde diciembre de 2026.

- **Regiones:** Estados Unidos o Unión Europea.
- Su copia está lista en aproximadamente un minuto, sin asistente de configuración ni paso de base de datos.
- Las actualizaciones se prueban antes de llegar a su copia.
- Las copias de seguridad nocturnas pueden ir a un almacenamiento que su iglesia controla, una vez que las active.
- Puede usar su propio nombre de dominio con un certificado de seguridad gratuito.

<div style="border:1px solid rgba(21,25,30,0.15);border-radius:12px;padding:20px 24px;margin:16px 0 8px;max-width:560px">
<p style="margin:0 0 4px"><strong>PikaPods</strong></p>
<p style="margin:0 0 14px">La mejor primera opción para iglesias en Estados Unidos o Europa que quieren ChurchCRM funcionando de inmediato.</p>
<a class="btn-ed" href="https://www.pikapods.com/apps/churchcrm">Abrir ChurchCRM en PikaPods</a>
</div>

PikaPods comparte parte de sus ingresos de hosting de ChurchCRM con el proyecto, sin costo adicional para usted.

### Elestio

**Elestio** ha confirmado un servicio de ChurchCRM totalmente administrado, construido sobre nuestra configuración de producción con Docker Compose y MariaDB 11.4. Su página de ChurchCRM estará disponible pronto, y las instalaciones de Elestio ya aparecen en nuestros reportes.

- **Regiones:** más de 100 regiones en 11 proveedores de nube, por lo que puede ubicar una iglesia cerca de casi cualquier lugar.
- Elestio da a cada servicio su propio servidor dedicado y se encarga de la instalación.
- Copias de seguridad diarias con restauración desde un panel, certificados de seguridad y actualizaciones de software en una ventana semanal que usted elige.

Cuando la página de ChurchCRM de Elestio esté activa, esta página enlazará a ella. Mientras tanto, las iglesias fuera de EE. UU. y Europa pueden usar el camino del servidor propio.

### ¿Qué proveedor primero?

| Dónde está su iglesia | Empiece con |
| --- | --- |
| Estados Unidos | PikaPods, región de EE. UU. |
| Europa | PikaPods, región de la UE |
| Otras partes del mundo | Elestio, en la región más cercana, cuando su página esté activa; o su propio servidor |

Vea todas las opciones de hosting, incluidos los instaladores de un clic y el hosting gratuito para organizaciones sin fines de lucro, en la **[página de hosting](/es/hosting.html)**.

<h2 id="own-server">Camino 2: ejecutarlo en su propio servidor</h2>

Si su iglesia tiene un voluntario técnico, o simplemente quiere todo bajo su propio techo, el paquete oficial de Docker es una forma compatible de ejecutar ChurchCRM para una iglesia real. Los pasos, en resumen:

1. **Alquile un servidor pequeño** (a menudo llamado VPS) a la empresa que prefiera, en una región cercana a su iglesia. Revise los [requisitos del sistema](https://docs.churchcrm.io/installation/system-requirements).
2. **Instale Docker** en él.
3. **Descargue nuestra pila Compose** de la documentación y complete unos pocos ajustes, como la contraseña de la base de datos.
4. **Inícielo.** Docker crea la base de datos e inicia ChurchCRM.
5. **Protéjalo.** Siga la guía [Securing Your Installation](https://docs.churchcrm.io/installation/securing-your-installation) y luego configure copias de seguridad periódicas.

Los comandos y archivos exactos están en la **[guía de instalación con Docker](https://docs.churchcrm.io/installation/docker)**, que mantenemos al día. Esa guía es la fuente de verdad para los pasos técnicos.

## Siga adelante

- **[Guía de instalación con Docker](https://docs.churchcrm.io/installation/docker)**: configuración y actualizaciones paso a paso.
- **[Página de la imagen en Docker Hub](https://hub.docker.com/r/churchcrm/crm)**: la imagen oficial `churchcrm/crm`.
- **[Página de instalación](/es/install.html)**: todas las formas de instalar ChurchCRM.
- **[Página de hosting](/es/hosting.html)**: todos los lugares donde puede ejecutarse ChurchCRM.
- **[Demo en vivo](/es/demo.html)**: pruebe ChurchCRM con datos de ejemplo antes de decidir.
