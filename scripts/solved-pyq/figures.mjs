/**
 * Solved PYQs — one entry point for every figure shorthand.
 *
 * A record always stores plain generated SVG; the specs exist only so that the drawings a question
 * needs can be declared compactly in a patch file. This module routes a spec to the renderer that
 * understands its `kind`.
 */
import { renderSpec as renderChem } from "./chem-svg.mjs";
import { renderCircuitSpec } from "./circuit-svg.mjs";

const CIRCUIT = new Set(["circuit", "logic", "wave"]);

export function renderSpec(spec) {
  return CIRCUIT.has(spec.kind) ? renderCircuitSpec(spec) : renderChem(spec);
}
