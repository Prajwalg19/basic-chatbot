import { google } from '@ai-sdk/google';
import { streamText, type UIMessage, convertToModelMessages } from 'ai';
import type { RequestHandler } from '@sveltejs/kit';
export const POST: RequestHandler = async ({ request }) => {
	const { messages }: { messages: UIMessage[] } = await request.json();

	const result = streamText({
		model: google('gemini-2.0-flash'),
		messages: convertToModelMessages(messages)
	});
	return result.toUIMessageStreamResponse();
};
