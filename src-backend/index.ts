console.log("Hello via Bun!");

const bundle = await import("../src-frontend/index.html", {with:{type:"html"}})

Bun.serve({
	port: 3000,
	development: true,
	routes: {
		"/": bundle.default
	}
})
