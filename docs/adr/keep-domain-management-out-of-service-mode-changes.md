---
date: 2026-12-26
status: proposed
---

# Keep domain management out of service mode changes

## Context

The [closed mode](close-the-service-by-a-deploy-mode.md) must serve the same hostname when it suspends delivery.
Both deployment modes declare the domain that [Terraform tracks](https://github.com/34dipity/worker-sites/blob/main/catalog/hellooo.json).

## Decision

Manage the Custom Domain in Terraform.
Omit domain declarations from both Worker modes.
Turn off `workersDev` and `previewUrls` explicitly to [keep alternative URLs off](https://developers.cloudflare.com/workers/wrangler/configuration/#source-of-truth).
Keep the D1 binding, email trigger, and scheduled trigger in the Worker configuration.

## Alternatives

Declaring the domain in every deployment would let the CLI restore a missing route.
Routine service changes would then need permission to write the same route as Terraform.

## Consequences

Repair a missing route through the infrastructure project.
Changing service modes still requires a deployment.

## Confirmation

Run `cf deploy --dry-run` in both modes and inspect the generated Worker configuration.
Check the domain plan before and after an approved deployment.
Revisit the split if a future CLI detaches omitted domains.
