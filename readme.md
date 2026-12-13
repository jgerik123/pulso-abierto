Pulso Abierto — Consulta de criptomonedas
Descripción
Pulso Abierto es una aplicación web que permite consultar las cotizaciones actuales de Bitcoin, Ethereum y Solana en dólares estadounidenses.
Los precios se obtienen mediante la API pública de CoinGecko y se presentan en tarjetas individuales para facilitar su lectura. La aplicación permite actualizar las cotizaciones manualmente y cuenta con un diseño adaptable a dispositivos móviles y computadoras.
API utilizada
•	Nombre: CoinGecko API.
•	Endpoint consultado:
https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd
•	Método: GET.
•	Parámetros:
o	ids: identifica las criptomonedas que se consultan (bitcoin, ethereum y solana).
o	vs_currencies: establece la moneda en la que se expresan los precios (usd).
•	Propiedades de la respuesta utilizadas:
o	bitcoin.usd
o	ethereum.usd
o	solana.usd
Instalación
Desde la carpeta del proyecto, ejecutar:
npm install
Esto instala las dependencias necesarias para ejecutar y desarrollar la aplicación.
Ejecución
Para iniciar el servidor de desarrollo:
npm run dev
La aplicación queda disponible en:
http://localhost:5173/
Otros comandos disponibles:
npm run typecheck  # Comprueba los tipos de TypeScript
npm run lint       # Revisa el código con ESLint
npm run format     # Aplica el formato de Prettier
npm run build      # Genera la versión de producción en dist/
npm run preview    # Permite previsualizar la versión de producción
Estados de la interfaz
La aplicación contempla los siguientes estados:
•	Inicial: muestra la estructura de la aplicación antes de obtener las cotizaciones.
•	Carga: informa que se están consultando los precios y deshabilita temporalmente el botón de actualización.
•	Resultado: presenta las cotizaciones obtenidas de Bitcoin, Ethereum y Solana.
•	Vacío: informa cuando no hay cotizaciones disponibles.
•	Error: muestra un mensaje cuando ocurre un problema al consultar la API y permite volver a intentar la consulta.
Capturas
Las capturas de pantalla de la vista de escritorio, vista móvil y estados de la interfaz se encuentran en la carpeta /capturas, incluida en el ZIP de entrega.
Tecnologías utilizadas
•	HTML5.
•	CSS3 (Flexbox y Grid).
•	TypeScript.
•	Vite.
•	ESLint.
•	Prettier.
•	CoinGecko API.
