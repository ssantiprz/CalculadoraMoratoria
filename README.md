# Simulador de Moratoria Municipal

Aplicación web responsive para comparar alternativas de regularización sin solicitar ni almacenar datos personales. Los importes viven solamente en el estado de la sesión abierta.

## Requisitos y comandos

- Node.js 20 o superior.
- Instalar: `npm install`
- Desarrollo: `npm run dev`
- Pruebas: `npm test`
- Compilar para producción: `npm run build`
- Vista previa: `npm run preview`

## Configuración de reglas

Todas las reglas se editan exclusivamente en `src/config/moratoriaConfig.ts`: rangos y máximo de cuotas, descuento de intereses, recargo de financiación, textos y condición destacada. Los porcentajes no definidos por la ordenanza están deliberadamente en `0` y señalados con un comentario para su actualización posterior.

## Privacidad e impresión

No existe backend, autenticación ni persistencia de las deudas. **Imprimir simulación** y **Guardar como PDF** abren el diálogo nativo del navegador; la hoja de impresión incluye la alternativa seleccionada y omite controles e información innecesaria.

## Publicación en GitHub Pages

Vite utiliza la ruta base `/CalculadoraMoratoria/`. Cada envío a la rama `main` ejecuta `.github/workflows/deploy.yml`, compila el código fuente y publica `dist` mediante GitHub Actions. La aplicación queda disponible en <https://ssantiprz.github.io/CalculadoraMoratoria/>.

En la configuración del repositorio, **Settings > Pages > Build and deployment** debe tener seleccionado **Source: GitHub Actions**.
