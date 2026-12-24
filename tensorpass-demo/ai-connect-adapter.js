import { services, faqs, findAnswer, followUpDraft } from './catalogue.js';

/**
 * AI Connect integration, per official TensorPass docs only:
 * - https://tensorpass.app/docs/quickstart/site-key
 * - https://tensorpass.app/docs/modules/web-components
 * - https://tensorpass.app/docs/without-code
 *
 * The page loads @tensorpass/aiconnect-elements from jsDelivr with
 * data-site-key (public key for sulemanali303.github.io; per docs it also
 * works on localhost/127.0.0.1). The <aiconnect-chat> element gets its
 * tools through the `tools` property (static page, no MCP server), set in
 * app.js before the elements script tag that follows it.
 *
 * The deterministic catalogue fallback below is retained so the demo still
 * answers if the visitor has no AI account / declines to connect.
 */
export const siteKey = 'tpk_irp_axUYfPMr5MZiGpn5v3BV';
export const siteDomain = 'sulemanali303.github.io';
export const integrationStatus = 'ai-connect-web-components-connected-fallback-retained';

export const catalogueTools = {
  async listTools() {
    return [
      {
        name: 'search_catalogue',
        description: 'Search the trusted service catalogue and FAQs. Always call this before answering questions about services, prices, timelines, refunds, or open quotes.',
        inputSchema: {
          type: 'object',
          properties: { query: { type: 'string', description: "Words from the visitor's question" } },
          required: ['query'],
        },
      },
      {
        name: 'draft_follow_up',
        description: 'Draft a polite quote follow-up for human review. Never sends anything.',
        inputSchema: {
          type: 'object',
          properties: { question: { type: 'string', description: "The visitor's question or quote context" } },
          required: ['question'],
        },
      },
    ];
  },
  async callTool(name, args = {}) {
    if (name === 'search_catalogue') {
      const query = String(args.query || '');
      const answer = findAnswer(query);
      return JSON.stringify({
        trustedAnswer: answer,
        services: services.map(({ name, price, timeline }) => ({ name, price, timeline })),
        faqs: faqs.map((f) => f.answer),
        note: answer ? 'Use trustedAnswer; do not invent prices or policy beyond it.' : 'No trusted answer matched. Say so and offer the listed services; do not invent prices or policy.',
      });
    }
    if (name === 'draft_follow_up') {
      return JSON.stringify({ draft: followUpDraft(String(args.question || 'your quote')), note: 'Human review required before sending. Nothing was sent.' });
    }
    throw new Error(`Unknown tool ${name}`);
  },
};

/** Local fallback, retained. UI contract: ask(question) -> Promise<string>. */
export async function ask(question, { simulateError = false } = {}) {
  await new Promise(resolve => setTimeout(resolve, 450));
  if (simulateError) throw new Error('The assistant could not answer just now. Your question was not sent anywhere. Please try again.');
  const answer = findAnswer(question);
  if (!answer) throw new Error('I do not have a trusted answer for that yet. Try asking about services, timing, refunds, or an open quote.');
  return answer;
}
