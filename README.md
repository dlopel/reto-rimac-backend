# Appointment Backend (AWS Serverless)

Backend para agendamiento de citas médicas para asegurados, construido con AWS Serverless, TypeScript y Node.js.

El sistema maneja un flujo asíncrono basado en eventos para procesar citas médicas por país (Perú y Chile).

---

## Servicios AWS utilizados

La infraestructura es aprovisionada mediante Serverless Framework y CloudFormation.

Servicios utilizados:

### API Gateway
Exposición de endpoints HTTP.

### AWS Lambda

- appointment
- appointmentPe
- appointmentCl
- appointmentCompleted

### DynamoDB
Almacenamiento del estado de los agendamientos.

### SNS
Distribución de eventos de creación de citas.

### SQS

- SQS_PE
- SQS_CL
- SQS_COMPLETED

### EventBridge
Comunicación de eventos de finalización de agendamiento.

### Amazon RDS (MySQL)
Persistencia final de las citas por país.

---

## Arquitectura

El proyecto sigue principios de Clean Architecture y arquitectura orientada a eventos.

```text
src/
├── domain/ # Entidades y contratos
├── application/ # Use cases
├── infrastructure/ # Implementaciones AWS y DB
├── handlers/ # Lambdas (entrypoints)
└── shared/ # conexiones y utilidades
```

---

## Flujo del sistema

1. El cliente envía una solicitud de creación de cita
2. Lambda `appointment` guarda la cita en DynamoDB con estado `pending`
3. Se publica un evento en SNS
4. SNS enruta el mensaje a SQS según el país (PE / CL)
5. Lambda correspondiente procesa y guarda en MySQL (RDS)
6. Se publica evento en EventBridge indicando finalización
7. Lambda final actualiza DynamoDB a estado `completed`

---

## Requisitos

- Node.js 22+
- Serverless Framework
- Instancia MySQL accesible
- AWS CLI configurado

---

## Instalación

```bash
npm install
```

---

## Variables de entorno

Crear los archivos de entorno a partir de `.env.example`.

Archivos utilizados:

- `.env.dev` → entorno de desarrollo
- `.env.prod` → entorno de producción

---

## Pruebas

Ejecutar tests unitarios:

```bash
npm test
```

## Despliegue

Antes de desplegar asegúrese de contar con:

1. AWS CLI autenticado.
2. Dependencias instaladas (`npm install`).
3. Variables de entorno configuradas.

### Desarrollo

```bash
npm run deploy:dev
```

### Producción

```bash
npm run deploy:prod
```

## Documentación

### OpenAPI

La especificación OpenAPI se encuentra en:

```txt
docs/openapi.yaml
```

Previsualizar en `https://editor.swagger.io/`

### Postman

La colección de Postman se encuentra en:

```txt
docs/postman-collection.json
```

Para importarla:

1. Abrir Postman.
2. Seleccionar Import.
3. Elegir el archivo `postman-collection.json`.
```