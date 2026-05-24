# Simulador Clínico LDP

Prototipo funcional de una plataforma educativa para estudiantes de psicología. Permite practicar una entrevista psicológica inicial con un paciente virtual ficticio llamado Tomás.

El simulador tiene fines exclusivamente educativos. No reemplaza atención psicológica real ni constituye intervención clínica.

## Funcionalidades

- Pantalla de inicio con advertencia ética.
- Panel del estudiante con caso ficticio, antecedentes y objetivo de sesión.
- Entrevista escrita con respuestas simuladas de Tomás.
- Historial completo de conversación.
- Finalización de sesión con retroalimentación educativa.
- Evaluación formativa de encuadre, preguntas abiertas, validación, ausencia de juicios, exploración contextual y cierre.

## Requisitos

- Node.js 20 o superior recomendado.
- npm.

## Ejecución

Instala dependencias:

```bash
npm install
```

Inicia el servidor de desarrollo:

```bash
npm run dev
```

Luego abre la URL local que muestre Vite, normalmente:

```text
http://localhost:5173
```

## Scripts

- `npm run dev`: levanta el entorno de desarrollo.
- `npm run build`: genera una versión de producción.
- `npm run preview`: previsualiza la build.

## Nota ética y de datos

Todos los datos del caso son ficticios. El sistema no entrega diagnósticos, no realiza intervención clínica y no debe usarse con información real de pacientes.
