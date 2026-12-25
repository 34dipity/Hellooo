import assert from "node:assert/strict";
import configuration from "../../cloudflare.config.ts";

const { VITEST } = process.env;
const test: (name: string, body: () => void) => unknown = VITEST
	? (await import("vitest")).test
	: (await import("node:test")).test;

test("live modes preserve service triggers and leave domain management to Terraform", () => {
	for (const mode of ["production", "closed"]) {
		const { worker } = configuration({ mode, isPreview: false });
		assert.equal("domains" in worker, false, mode);
		assert.ok("workersDev" in worker && worker.workersDev === false, mode);
		assert.ok("previewUrls" in worker && worker.previewUrls === false, mode);
		assert.deepEqual(worker.triggers.map((trigger) => trigger.type).sort(), [
			"email",
			"scheduled",
		]);
		assert.equal(worker.env.SERVICE_CLOSED.value, String(mode === "closed"));
	}
});
