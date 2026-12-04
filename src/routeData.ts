import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

/**
 * Le menu est disponible sur toutes les pages, y compris l'accueil et la 404
 * (gabarit « splash », qui n'a normalement pas de barre latérale).
 */
export const onRequest = defineRouteMiddleware((context) => {
	context.locals.starlightRoute.hasSidebar = true;
});
