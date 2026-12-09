import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const agentPromptSchema = z.object({
  prompt: z.string().trim().min(3).max(1600),
});

export const requestWorkPlaceAgent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => agentPromptSchema.parse(input))
  .handler(async ({ data }) => {
    const { createWorkPlaceDraft } = await import("./work-place/agent.server");
    return createWorkPlaceDraft(data.prompt);
  });