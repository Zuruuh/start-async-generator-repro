import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";

export const Route = createFileRoute("/")({ component: Home });

const fn = createServerFn({ method: "POST" }).handler(async function* () {
	yield { hello: "world" };
});

function Home() {
	return (
		<div className="p-8">
			<h1 className="text-4xl font-bold">Welcome to TanStack Start</h1>
			<p className="mt-4 text-lg">
				Edit <code>src/routes/index.tsx</code> to get started.
			</p>
			<button onClick={() => fn()}>Test</button>
		</div>
	);
}
