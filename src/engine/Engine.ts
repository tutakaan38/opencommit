import OpenAI from 'openai';

export interface AiEngine {
  generateCommitMessage(
    messages: Array<OpenAI.Chat.ChatCompletionMessageParam>
  ): Promise<string | undefined>;
}
