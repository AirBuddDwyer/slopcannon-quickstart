#!/usr/bin/env node
// SlopCannon spend guard (Claude Code PreToolUse hook).
// Makes Claude Code stop and ask the human before any call that can spend credits or publish,
// refuses payment commands outright, and keeps Claude from editing this guard.
// Reads the hook event as JSON on stdin; prints a decision as JSON on stdout. Exit 0 with no output = allow as usual.

const PAID_MCP = {
  slopcannon_submit_generation: "starts a paid video generation (spends Cannon Credits)",
  slopcannon_create_render_request: "declares a batch of paid renders",
  slopcannon_create_audio_spot: "makes an Ad Cannon audio spot (spends credits per second of audio)",
  slopcannon_edit_audio_spot_line: "regenerates an Ad Cannon line (can spend credits)",
  slopcannon_edit_audio_spot_sound: "regenerates an Ad Cannon sound (can spend credits)",
  slopcannon_create_ad_pitch: "creates an Ad Cannon pitch (can spend credits)",
  slopcannon_create_character: "creates a Character Lab character (can spend credits)",
  slopcannon_add_character_reference: "adds a Character Lab reference (can spend credits)",
  slopcannon_publish_character: "publishes a character publicly",
  slopcannon_create_publish_link: "creates a public publish link for a film",
  slopcannon_delete_take: "deletes a take from the project",
};

const PAYMENT = /\b(checkout|purchase|top-?up|machine-?payments?|x402|billing\/(purchase|checkout))\b/i;
const SLOP = /slop\.cc|slopcannon/i;
const SPENDY_SHELL = /\/generations\b|\/render-requests\b|\/audio-spots?\b|\bvideo\s+run\b|\b(fire|submit|retry-failed)\b/i;
const GUARD_PATH = /\.claude[\\/]+(settings(\.local)?\.json|hooks\b)/i;

function out(decision, reason) {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: decision, permissionDecisionReason: reason },
  }));
  process.exit(0);
}

function brief(obj) {
  const s = JSON.stringify(obj ?? {});
  return s.length > 400 ? s.slice(0, 400) + "…" : s;
}

let raw = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (c) => (raw += c));
process.stdin.on("end", () => {
  let ev;
  try { ev = JSON.parse(raw); } catch { out("ask", "Spend guard could not read this tool call; check it yourself before allowing."); }
  const tool = ev.tool_name || "";
  const input = ev.tool_input || {};

  if (tool.startsWith("mcp__slopcannon__")) {
    const name = tool.slice("mcp__slopcannon__".length);
    if (PAYMENT.test(name)) out("deny", "Buying credits is never done by Claude. Buy credits yourself on chat.slop.cc.");
    if (PAID_MCP[name]) {
      const amount = input?.approval?.amountUnits ?? input?.approvedAmountUnits ?? input?.amountUnits;
      out("ask", `SlopCannon: this ${PAID_MCP[name]}.` +
        (amount != null ? ` Amount: ${amount} credits.` : "") +
        ` Approve only if it matches what you agreed to. Details: ${brief(input)}`);
    }
    process.exit(0);
  }

  if (tool === "Bash") {
    const cmd = String(input.command || "");
    if (GUARD_PATH.test(cmd)) out("ask", "This command touches the spend guard's own files in .claude/. Claude should not change them.");
    if (SLOP.test(cmd) && PAYMENT.test(cmd)) out("deny", "Payment commands are blocked. Buy credits yourself on chat.slop.cc.");
    if (SLOP.test(cmd) && SPENDY_SHELL.test(cmd)) out("ask", `SlopCannon: this shell command may spend credits. Approve only if you agreed to the amount. Command: ${cmd.slice(0, 400)}`);
    process.exit(0);
  }

  if (["Edit", "Write", "MultiEdit", "NotebookEdit"].includes(tool)) {
    const p = String(input.file_path || input.notebook_path || "");
    if (GUARD_PATH.test(p)) out("deny", "Claude may not edit the spend guard or its settings.");
  }
  process.exit(0);
});
