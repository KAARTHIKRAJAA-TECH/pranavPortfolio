globalThis.__nitro_main__ = import.meta.url;
import { a as FastResponse, n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"4f95-3RXc3p2mhEAs1WBwaIvE0Y0uu0Y\"",
		"mtime": "2026-07-11T06:16:47.993Z",
		"size": 20373,
		"path": "../public/favicon.ico"
	},
	"/assets/routes-DBWdFY10.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17f-AB/bJ3YhPq8HRYmvwXAJzB6t8gY\"",
		"mtime": "2026-08-05T13:37:05.155Z",
		"size": 383,
		"path": "../public/assets/routes-DBWdFY10.js"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"623-Lju0/w22GlV1GTEIMjc7CzntmxI\"",
		"mtime": "2026-07-11T08:25:13.657Z",
		"size": 1571,
		"path": "../public/favicon.png"
	},
	"/assets/styles-DlkboLf_.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1108b-YOsT2Si4UeALAqJWxcCcXJIeca8\"",
		"mtime": "2026-08-05T13:37:05.156Z",
		"size": 69771,
		"path": "../public/assets/styles-DlkboLf_.css"
	},
	"/portfolio/index.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"54e6-wwcZrp7OphTgKn2QIuxnIhFGEY0\"",
		"mtime": "2026-08-05T13:36:33.443Z",
		"size": 21734,
		"path": "../public/portfolio/index.html"
	},
	"/assets/index-yOGS5MxU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53f48-2C5nsKFLzf483GLWP2jaMuck65I\"",
		"mtime": "2026-08-05T13:37:05.153Z",
		"size": 343880,
		"path": "../public/assets/index-yOGS5MxU.js"
	},
	"/portfolio/Unconfirmed 196075.crdownload": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"18cc-k0ry7XPleeFhK5HvYWUyrCmi7AQ\"",
		"mtime": "2026-07-11T06:16:08.676Z",
		"size": 6348,
		"path": "../public/portfolio/Unconfirmed 196075.crdownload"
	},
	"/portfolio/styles.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"666b-QzAQCn8jWiaJH+pkLH1Uf4Zu6Gk\"",
		"mtime": "2026-08-05T12:54:37.299Z",
		"size": 26219,
		"path": "../public/portfolio/styles.css"
	},
	"/portfolio/script.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1723-0SJp4zf6dEuicrmrdlAmqpA7+SA\"",
		"mtime": "2026-08-05T10:07:21.290Z",
		"size": 5923,
		"path": "../public/portfolio/script.js"
	},
	"/portfolio/assets/portrai.jpg": {
		"type": "image/jpeg",
		"etag": "\"13ff5-BigsKP3SQOujA6AZ7KZ74RDOuSE\"",
		"mtime": "2026-07-11T06:14:53.549Z",
		"size": 81909,
		"path": "../public/portfolio/assets/portrai.jpg"
	},
	"/portfolio/assets/portrait (1).png": {
		"type": "image/png",
		"etag": "\"40125-gLr6piDg7BjHgwmOfIlN+RB9gtE\"",
		"mtime": "2026-07-11T08:01:58.386Z",
		"size": 262437,
		"path": "../public/portfolio/assets/portrait (1).png"
	},
	"/portfolio/assets/Resume-H (1).pdf": {
		"type": "application/pdf",
		"etag": "\"246d9-ga5G9d3nyldVBZxl9KqsAQS5fBo\"",
		"mtime": "2025-10-27T01:39:52.044Z",
		"size": 149209,
		"path": "../public/portfolio/assets/Resume-H (1).pdf"
	},
	"/portfolio/assets/KAARTHIKRAJA A.JPG": {
		"type": "image/jpeg",
		"etag": "\"33176b-nsvmIcVfEGjUaoZAfrAfVX4fbs0\"",
		"mtime": "2026-08-05T12:34:07.920Z",
		"size": 3348331,
		"path": "../public/portfolio/assets/KAARTHIKRAJA A.JPG"
	},
	"/portfolio/assets/bg-projects.mp4": {
		"type": "video/mp4",
		"etag": "\"d81d1f-bDgttc03ybeNCdgl3tGvnu/8YmU\"",
		"mtime": "2026-07-11T06:14:39.056Z",
		"size": 14163231,
		"path": "../public/portfolio/assets/bg-projects.mp4"
	},
	"/portfolio/assets/bg-about.mp4": {
		"type": "video/mp4",
		"etag": "\"13d0a02-B/FU4exLWaa5WnWGYjLbRYBbMTY\"",
		"mtime": "2026-07-11T06:11:49.703Z",
		"size": 20777474,
		"path": "../public/portfolio/assets/bg-about.mp4"
	},
	"/portfolio/assets/bg-hero.mp4": {
		"type": "video/mp4",
		"etag": "\"13bd9e6-GxX6LNix/ckDSRwoDRlRUl1dAnI\"",
		"mtime": "2026-07-11T06:14:28.506Z",
		"size": 20699622,
		"path": "../public/portfolio/assets/bg-hero.mp4"
	},
	"/portfolio/assets/bg-education.mp4": {
		"type": "video/mp4",
		"etag": "\"15491b2-wNFNCnRHi9QG+Hks3UzgxZ0TyMU\"",
		"mtime": "2026-07-11T06:13:22.976Z",
		"size": 22319538,
		"path": "../public/portfolio/assets/bg-education.mp4"
	},
	"/portfolio/assets/bg-contact.mp4": {
		"type": "video/mp4",
		"etag": "\"192404b-TfXaKG+j1hsjAgiAz0S4FT1iYUQ\"",
		"mtime": "2026-07-11T06:12:37.559Z",
		"size": 26361931,
		"path": "../public/portfolio/assets/bg-contact.mp4"
	},
	"/portfolio/assets/bg-skills.mp4": {
		"type": "video/mp4",
		"etag": "\"1aa9d9b-CL+WIUi+zQSWGuRVUFCxBC4Jzsw\"",
		"mtime": "2026-07-11T06:14:57.153Z",
		"size": 27958683,
		"path": "../public/portfolio/assets/bg-skills.mp4"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_wmENgs = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_wmENgs
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
