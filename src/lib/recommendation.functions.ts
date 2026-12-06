import { createServerFn } from "@tanstack/react-start";
import { projectBriefSchema, recommendationInstructions, recommendationSchema } from "./recommendation";

export const recommendProject = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => projectBriefSchema.parse(input))
  .handler(async ({ data }) => {
    const { streamResponse, GatewayError } = await import("@lovable.dev/ai-gateway");
    try {
      const stream = await streamResponse({
        model: "openai/gpt-6-astra",
        instructions: recommendationInstructions(),
        input: [{ role: "user", content: data.brief }],
        reasoning: { effort: "low" },
        max_output_tokens: 1800,
        text: { format: {
          type: "json_schema", name: "service_recommendation", strict: true,
          schema: { type: "object", additionalProperties: false,
            properties: {
              serviceIndex: { type: "integer", enum: [-1, 0, 1, 2] },
              reason: { type: "string" },
              questions: { type: "array", items: { type: "string" }, maxItems: 3 },
            }, required: ["serviceIndex", "reason", "questions"],
          },
        } },
      });
      let text = "";
      let completed = false;
      let refused = false;
      for await (const event of stream) {
        if (event.type === "response.output_text.delta") text += event.delta;
        if (event.type === "response.refusal.delta") refused = true;
        if (event.type === "response.completed") completed = true;
      }
      if (refused) return { ok: false as const, error: "Je ne peux pas répondre à cette demande. Vous pouvez contacter Cadorelle pour votre projet web." };
      if (!completed) throw new Error("Incomplete recommendation");
      return { ok: true as const, recommendation: recommendationSchema.parse(JSON.parse(text)) };
    } catch (error) {
      if (error instanceof GatewayError) {
        console.error("recommendation gateway failure", { code: error.code, ids: error.ids, outcome: error.outcome });
      } else {
        console.error("recommendation response could not be read");
      }
      return { ok: false as const, error: "La recommandation est momentanément indisponible. Votre description est conservée ; vous pouvez contacter Cadorelle directement." };
    }
  });