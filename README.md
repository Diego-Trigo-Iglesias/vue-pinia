# vue-pinia-app

Lista de tareas hecha con Vue 3, Pinia, TypeScript y Vite. Cada tarea tiene un
texto y una fecha límite; se pueden marcar como hechas y borrar, y se muestran
ordenadas por fecha. Se guardan en el `localStorage` del navegador, así que se
conservan al recargar la página.

## Puesta en marcha

Requiere Node 24 (ver `.nvmrc`).

```sh
npm install
npm run dev
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run type-check` | Comprueba los tipos con `vue-tsc` |
| `npm run lint` | ESLint, corrigiendo lo que pueda |
| `npm run format` | Da formato a `src/` con Prettier |
| `npm test` | Tests con Vitest |
| `npm run build` | Comprueba tipos y compila en `dist/` |
| `npm run preview` | Sirve la compilación en local |

## Estructura

- `src/stores/taskStore.ts`: estado de las tareas y su guardado.
- `src/components/`: formulario, lista y tarea.
- `src/views/HomeView.vue`: página principal.

## Versión de TypeScript

TypeScript está fijado a `~6.0.3`. `vue-tsc` 3.4.4 no funciona con la 7: carga
`typescript/lib/tsc`, que ese paquete ya no expone, y falla con
`ERR_PACKAGE_PATH_NOT_EXPORTED`. Se podrá subir cuando `vue-tsc` la admita.
