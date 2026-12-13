# Pulso Abierto — Mercado de criptomonedas

Aplicación web para consultar las cotizaciones de Bitcoin, Ethereum y Solana en dólares estadounidenses.

## Enlaces

- **Aplicación publicada:** https://pulso-abierto-bowyefgc2-jgerik.vercel.app/
- **Repositorio GitHub:** https://github.com/jgerik123/pulso-abierto

## Descripción

Pulso Abierto permite consultar los precios actuales de las principales criptomonedas, buscar y filtrar activos, acceder a sus páginas de detalle y guardar favoritos.

La interfaz presenta estados de carga, resultados, ausencia de coincidencias y errores de conexión. Cuenta con diseño adaptable a computadoras y dispositivos móviles.

## Funcionalidades

- Consulta de cotizaciones mediante la API de CoinGecko.
- Actualización manual de precios.
- Búsqueda y filtrado de criptomonedas.
- Páginas de detalle mediante rutas dinámicas.
- Sistema de favoritos con persistencia en el almacenamiento local.
- Manejo de estados de carga, error y resultados vacíos.
- Diseño responsive.

## Tecnologías utilizadas

- React.
- TypeScript.
- Vite.
- React Router.
- Zustand.
- Zod.
- Vitest.
- Testing Library.
- ESLint.
- Prettier.
- CSS3.
- CoinGecko API.

## API utilizada

**CoinGecko API**

Endpoint:

`https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd`

- Método: GET.
- `ids`: identifica las criptomonedas consultadas.
- `vs_currencies`: establece la moneda de cotización (USD).

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/jgerik123/pulso-abierto.git
```

Ingresar a la carpeta:

```bash
cd pulso-abierto
```

Instalar las dependencias:

```bash
npm install
```

## Ejecución en desarrollo

```bash
npm run dev
```

La aplicación estará disponible en:

`http://localhost:5173/`

## Comandos disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run typecheck` | Comprueba los tipos de TypeScript. |
| `npm run lint` | Ejecuta ESLint. |
| `npm run test:run` | Ejecuta las pruebas automatizadas. |
| `npm run format` | Aplica el formato con Prettier. |
| `npm run build` | Genera la versión de producción. |
| `npm run preview` | Previsualiza la versión de producción. |

## Pruebas y validaciones

El proyecto incluye pruebas automatizadas para componentes, páginas, servicios y almacenamiento de favoritos.

Antes de la entrega se verificaron:

- TypeScript sin errores.
- ESLint sin errores.
- Pruebas automatizadas: 4 archivos y 10 pruebas aprobadas.
- Compilación de producción exitosa.
- Funcionamiento de la vista de producción.
- Diseño responsive.
- Funcionamiento de la aplicación desplegada en Vercel.

## Estructura del proyecto

```text
src/
├── components/
├── pages/
├── services/
├── store/
├── types/
├── utils/
├── test/
├── App.tsx
├── main.tsx
└── style.css

Capturas/
```

## Capturas de pantalla

La carpeta `Capturas/` contiene imágenes de la aplicación en escritorio y dispositivos móviles, además de los distintos estados de la interfaz y las pruebas de manejo de errores.

## Despliegue

La aplicación está publicada mediante Vercel y conectada al repositorio de GitHub. Las nuevas modificaciones enviadas a la rama principal pueden generar nuevos despliegues automáticamente.

**Estado:** versión final publicada.