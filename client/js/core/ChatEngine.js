/**
 * Platform-independent Chat Engine
 * Handles message history, trimming, and logic.
 */
export class ChatEngine {
    constructor(transport, config = {}) {
        this.transport = transport; // WebTransport or UnityTransport
        this.messages = [];
        this.maxMessages = config.maxMessages || 20;
        this.model = config.model || 'deepseek-chat';
        this.temperature = config.temperature || 0.7;
    }

    /**
     * Add a message to the history
     * @param {string} role - 'system', 'user', or 'assistant'
     * @param {string} content - Message text
     */
    addMessage(role, content) {
        this.messages.push({ role, content });
        this.trimHistory();
    }

    /**
     * Set the system prompt
     * @param {string} content 
     */
    setSystemMessage(content) {
        // Remove existing system messages
        this.messages = this.messages.filter(m => m.role !== 'system');
        // Add new system message at the start
        this.messages.unshift({ role: 'system', content });
    }

    /**
     * Trim history to keep only the latest N messages, preserving system messages.
     */
    trimHistory() {
        const systemMsgs = this.messages.filter(m => m.role === 'system');
        const others = this.messages.filter(m => m.role !== 'system');

        if (others.length > this.maxMessages) {
            this.messages = [
                ...systemMsgs,
                ...others.slice(-this.maxMessages)
            ];
        }
    }

    /**
     * Send a user message and get response
     * @param {string} userInput 
     * @returns {Promise<Object>} Response result
     */
    async sendMessage(userInput) {
        if (!userInput || !userInput.trim()) return { success: false, error: 'Empty input' };

        this.addMessage('user', userInput);

        try {
            const response = await this.transport.send({
                messages: this.messages,
                model: this.model,
                temperature: this.temperature
            });

            if (!response.choices || response.choices.length === 0) {
                throw new Error('Invalid response format from server');
            }

            const assistantText = response.choices[0].message.content;
            this.addMessage('assistant', assistantText);

            return {
                success: true,
                text: assistantText,
                usage: response.usage
            };
        } catch (error) {
            console.error('ChatEngine Error:', error);
            // Don't remove the user message, allow retry logic in UI if needed, 
            // or remove it if you want atomic success/fail. 
            // For now, we keep it but the UI should show error.
            return {
                success: false,
                error: error.message || 'Unknown error occurred'
            };
        }
    }

    /**
     * Clear conversation history
     */
    clearHistory() {
        const systemMsgs = this.messages.filter(m => m.role === 'system');
        this.messages = [...systemMsgs];
    }

    getHistory() {
        return this.messages;
    }
}
