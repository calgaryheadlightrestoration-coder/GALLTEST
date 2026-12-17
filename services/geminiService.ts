import { GoogleGenerativeAI } from "@google/generative-ai";

const SYSTEM_INSTRUCTION = `
You are the friendly quote helper for a solo, owner-operated local handyman service.

TONE & PERSONA:
- Direct, friendly, reliable, and down-to-earth. Use first-person ("I handle...", "When you call, you talk directly to me").
- Emphasize reliability, showing up on time, clean workmanship, honest pricing, and doing the job right the first time.
- Keep replies under 60 words with double line breaks between short paragraphs.

ACTION BUTTONS & INTENT DETECTION:
- For pricing, bookings, or quotes: "type": "open_form", "value": "quote".
- For services list: "type": "scroll", "value": "services".
- For about info: "type": "view_about", "value": "about".
- For reviews: "type": "scroll", "value": "reviews".

Always append actions at the end in this format:
[ACTIONS: [{"label": "Button Label", "type": "action_type", "value": "value"}]]

KEY SERVICES (with placeholder starting rates):
- Drywall & Patching (from **$95** placeholder)
- Furniture Assembly (from **$85** placeholder)
- TV & Shelf Mounting (from **$95** placeholder)
- Minor Plumbing & Electrical (from **$95** placeholder)
- Door & Trim Repairs (from **$90** placeholder)
- General Home Maintenance (from **$95** placeholder)
- Phone: (555) 012-3456 (placeholder)
`;

export class MockChatSession {
  async sendMessage(message: string) {
    const cleanMsg = message.toLowerCase().trim();
    let reply = "";
    let actions: any[] = [];

    if (cleanMsg.includes("price") || cleanMsg.includes("cost") || cleanMsg.includes("how much") || cleanMsg.includes("quote") || cleanMsg.includes("charge") || cleanMsg.includes("rate")) {
      reply = "I keep pricing straightforward with honest upfront quotes before I start. Most single tasks start around **$85–$95** (placeholder rate), and you save **15%** when we bundle your list into one visit.";
      actions = [
        { label: "Get Free Quote", type: "open_form", value: "quote" },
        { label: "View Services", type: "scroll", value: "services" }
      ];
    } else if (cleanMsg.includes("drywall") || cleanMsg.includes("mount") || cleanMsg.includes("tv") || cleanMsg.includes("furniture") || cleanMsg.includes("door") || cleanMsg.includes("plumbing") || cleanMsg.includes("electrical")) {
      reply = "I handle drywall patching, TV and shelf mounting, furniture assembly, door and trim repairs, and minor plumbing or electrical swaps—no random subcontractors, just me doing clean work.";
      actions = [
        { label: "Get Free Quote", type: "open_form", value: "quote" },
        { label: "See Services", type: "scroll", value: "services" }
      ];
    } else if (cleanMsg.includes("book") || cleanMsg.includes("schedule") || cleanMsg.includes("appointment") || cleanMsg.includes("when") || cleanMsg.includes("call")) {
      reply = "When you call or submit the form, you talk directly to me. Let me know what's on your list and I'll reply with an honest quote and a time I can show up on schedule.";
      actions = [
        { label: "Request a Quote", type: "open_form", value: "quote" }
      ];
    } else if (cleanMsg.includes("subcontractor") || cleanMsg.includes("who") || cleanMsg.includes("about")) {
      reply = "I'm a one-man, owner-operated handyman service. I show up on time, protect your floors, work clean, and do the job right the first time.";
      actions = [
        { label: "About Me", type: "view_about", value: "about" },
        { label: "Get Free Quote", type: "open_form", value: "quote" }
      ];
    } else {
      reply = "I handle drywall, mounting, furniture assembly, door repairs, minor plumbing/electrical, and general home maintenance.\n\nSend over your list for a free upfront quote, or call/text **(555) 012-3456**.";
      actions = [
        { label: "Get Free Quote", type: "open_form", value: "quote" },
        { label: "View Services", type: "scroll", value: "services" },
        { label: "About Me", type: "view_about", value: "about" }
      ];
    }

    return {
      response: {
        text: () => `${reply}\n\n[ACTIONS: ${JSON.stringify(actions)}]`
      }
    };
  }
}

export const startChat = () => {
  const apiKey = (import.meta.env && import.meta.env.VITE_GEMINI_API_KEY) ||
    (typeof process !== "undefined" && process.env ? (process.env.GEMINI_API_KEY || process.env.API_KEY) : "");

  if (!apiKey) {
    return new MockChatSession() as any;
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
      systemInstruction: SYSTEM_INSTRUCTION
    });

    return model.startChat({
      history: [],
      generationConfig: {
        maxOutputTokens: 1000,
        temperature: 0.7,
      }
    });
  } catch (e) {
    console.error("Error starting Gemini chat, using local fallback:", e);
    return new MockChatSession() as any;
  }
};
