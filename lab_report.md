# Informe de Laboratorio: Aplicación Web Responsiva con JHipster

**Curso:** Fundamentos Sistemas de Información
**Universidad:** Universidad de Antioquia
**Estudiante:** [Nombre del Estudiante]

## 1. Introducción

Este informe detalla el proceso de configuración, desarrollo y despliegue de una aplicación web utilizando el framework JHipster. Se implementó una aplicación monolítica con backend en Spring Boot y frontend en React, integrando una base de datos MySQL desplegada en Docker.

## 2. Configuración del Entorno y Base de Datos

El primer paso consistió en levantar la infraestructura de datos. Se utilizó Docker Compose para iniciar un contenedor de MySQL.

![Levantando Base de Datos con Docker](fotos_lab/docker_mysql_start_1773460186243.png)

Posteriormente, se instalaron las dependencias del proyecto React utilizando el wrapper de npm proporcionado por JHipster.

![Instalación de Dependencias Frontend](fotos_lab/npm_install_finish_1773460212090.png)

## 3. Implementación del Modelo de Dominio (JDL)

Para cumplir con el ejercicio propuesto en la guía (página 31), se definió un modelo JDL para una **Aerolínea Virtual**. Este modelo incluye las entidades `Pasajero`, `Reserva`, `Vuelo` y `Asiento`, con sus respectivas relaciones One-To-Many y Many-To-One.

La generación de código se realizó con el comando `import-jdl`:

![Generación de Entidades de Aerolínea](fotos_lab/jhipster_import_jdl_1773460223668.png)

## 4. Ejecución de la Aplicación

Con el modelo generado y configurado, se procedió a iniciar ambos servicios:

### 4.1 Backend (Spring Boot)

Se utilizó Maven para ejecutar el servidor. Se aplicó un bypass a la verificación de la versión de Java para asegurar la compatibilidad con JDK 24.

![Ejecución exitosa del Backend](fotos_lab/backend_run_success_1773460252086.png)

### 4.2 Frontend (React)

El frontend se inició en modo desarrollo brindando recarga en tiempo real a través de Browsersync.

![Servidor React Activo](fotos_lab/frontend_start_success_1773460266138.png)

## 5. Solución de Problemas Técnicos

Durante el laboratorio, se identificó un conflicto de puertos causado por la integración automática de Docker Compose en Spring Boot 3.3+. Se resolvió desactivando esta propiedad en el archivo `application-dev.yml`, permitiendo que la aplicación se conectara correctamente al contenedor de base de datos iniciado manualmente.

## 6. Conclusiones

La utilización de JHipster permitió la generación rápida de un esqueleto funcional siguiendo las mejores prácticas de arquitectura. La integración con JDL facilitó el diseño del modelo de datos de la aerolínea y la generación automática de la interfaz de usuario para la gestión de pasajeros y vuelos.
