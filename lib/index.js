import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "运动心率区间";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "heart_rate",
    description: "运动心率区间：按参数精确计算，返回详细结果（估算值，非医疗建议）。",
    parameters: {"age":{"type":"number","required":true,"description":"年龄"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const age = Number(a.age);
  const max = 220 - age;
  const r = (lo, hi) => [Math.round(max * lo), Math.round(max * hi)];
  return { output: { age, max_hr: max, fat_burn_zone: r(0.6, 0.7), aerobic_zone: r(0.7, 0.8), anaerobic_zone: r(0.8, 0.9), note: "最大心率≈220-年龄；燃脂60-70%、有氧70-80%、无氧80-90%。" } };
})(args),
  }));
}

export { apply, inject, name };
