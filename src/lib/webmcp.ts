import { getLanguageFromPath } from '$lib/i18n/routes';

type ModelContext = {
  registerTool(tool: {
    name: string;
    description: string;
    inputSchema: { type: 'object'; properties: Record<string, never>; additionalProperties: false };
    execute(): Promise<{ content: { type: 'text'; text: string }[]; isError?: boolean }>;
  }): void;
};

export function registerWebMcp() {
  const context =
    (document as Document & { modelContext?: ModelContext }).modelContext ??
    (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
  if (!context?.registerTool) return;

  context.registerTool({
    name: 'get_eima_salut_information',
    description:
      'Read public information about EIMA SALUT, the Empenta programme in Mallorca, and contact and legal links in the language of the current page.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    async execute() {
      const language = getLanguageFromPath(location.pathname) ?? 'es';
      const path = language === 'es' ? '/index.md' : `/${language}/index.md`;
      try {
        const response = await fetch(path);
        if (response.ok && response.headers.get('content-type')?.startsWith('text/markdown')) {
          return { content: [{ type: 'text', text: await response.text() }] };
        }
      } catch {
        // Report unavailable public information through the tool result.
      }
      return {
        isError: true,
        content: [{ type: 'text', text: 'EIMA SALUT information is temporarily unavailable.' }]
      };
    }
  });
}
