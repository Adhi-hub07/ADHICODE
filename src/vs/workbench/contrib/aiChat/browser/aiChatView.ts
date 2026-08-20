import { Disposable } from 'vs/base/common/lifecycle';
import { IWorkbenchLayoutService } from 'vs/workbench/services/layout/browser/layoutService';
import { IThemeService } from 'vs/platform/theme/common/themeService';
import { IStorageService, StorageScope, StorageTarget } from 'vs/platform/storage/common/storage';

export class AIChatViewPart extends Disposable {
	static readonly ID = 'workbench.parts.aiChat';

	private container: HTMLElement | null = null;
	private chatMessages: HTMLElement | null = null;
	private chatInput: HTMLTextAreaElement | null = null;

	constructor(
		@IWorkbenchLayoutService private readonly layoutService: IWorkbenchLayoutService,
		@IThemeService private readonly themeService: IThemeService,
		@IStorageService private readonly storageService: IStorageService
	) {
		super();
		this.createChatPanel();
	}

	private createChatPanel(): void {
		this.container = document.createElement('div');
		this.container.className = 'ai-chat-container';
		this.container.style.cssText = `
			position: fixed;
			right: 0;
			top: 0;
			width: 400px;
			height: 100%;
			background: #1e1e1e;
			border-left: 1px solid #333;
			display: flex;
			flex-direction: column;
			z-index: 1000;
		`;

		// Header
		const header = document.createElement('div');
		header.className = 'ai-chat-header';
		header.style.cssText = `
			padding: 16px;
			border-bottom: 1px solid #333;
			background: #252526;
			color: #fff;
			font-weight: bold;
		`;
		header.textContent = '🤖 AI Chat - ADHICODE';

		// Messages container
		this.chatMessages = document.createElement('div');
		this.chatMessages.className = 'ai-chat-messages';
		this.chatMessages.style.cssText = `
			flex: 1;
			overflow-y: auto;
			padding: 16px;
			color: #ccc;
		`;

		// Welcome message
		const welcomeMsg = document.createElement('div');
		welcomeMsg.style.cssText = `
			padding: 12px;
			background: #2d2d2d;
			border-radius: 8px;
			margin-bottom: 12px;
		`;
		welcomeMsg.innerHTML = `
			<strong>Welcome to ADHICODE AI!</strong><br><br>
			Ask me anything about your code. I can help with:<br>
			• Code completion<br>
			• Bug detection<br>
			• Refactoring suggestions<br>
			• Code explanation<br><br>
			<strong>Commands:</strong><br>
			@code - Reference selected code<br>
			@explain - Explain code<br>
			@fix - Fix bugs<br>
			@refactor - Refactor code
		`;
		this.chatMessages.appendChild(welcomeMsg);

		// Input container
		const inputContainer = document.createElement('div');
		inputContainer.className = 'ai-chat-input-container';
		inputContainer.style.cssText = `
			padding: 16px;
			border-top: 1px solid #333;
			background: #252526;
		`;

		// Textarea
		this.chatInput = document.createElement('textarea');
		this.chatInput.placeholder = 'Ask AI anything... (@code, @explain, @fix, @refactor)';
		this.chatInput.style.cssText = `
			width: 100%;
			height: 80px;
			background: #3c3c3c;
			border: 1px solid #555;
			border-radius: 6px;
			color: #fff;
			padding: 12px;
			font-size: 14px;
			resize: none;
			font-family: inherit;
		`;

		// Send button
		const sendBtn = document.createElement('button');
		sendBtn.textContent = 'Send';
		sendBtn.style.cssText = `
			margin-top: 8px;
			padding: 8px 16px;
			background: #0e639c;
			color: white;
			border: none;
			border-radius: 4px;
			cursor: pointer;
			font-size: 14px;
		`;
		sendBtn.onmouseover = () => sendBtn.style.background = '#1177bb';
		sendBtn.onmouseout = () => sendBtn.style.background = '#0e639c';
		sendBtn.onclick = () => this.sendMessage();

		inputContainer.appendChild(this.chatInput);
		inputContainer.appendChild(sendBtn);

		this.container.appendChild(header);
		this.container.appendChild(this.chatMessages);
		this.container.appendChild(inputContainer);

		// Handle Enter key
		this.chatInput.addEventListener('keydown', (e) => {
			if (e.key === 'Enter' && !e.shiftKey) {
				e.preventDefault();
				this.sendMessage();
			}
		});
	}

	private sendMessage(): void {
		if (!this.chatInput || !this.chatMessages) return;

		const message = this.chatInput.value.trim();
		if (!message) return;

		// Add user message
		this.addMessage(message, 'user');
		this.chatInput.value = '';

		// Simulate AI response
		setTimeout(() => {
			const response = this.generateAIResponse(message);
			this.addMessage(response, 'ai');
		}, 500);
	}

	private addMessage(text: string, sender: 'user' | 'ai'): void {
		if (!this.chatMessages) return;

		const msgDiv = document.createElement('div');
		msgDiv.style.cssText = `
			padding: 12px;
			margin-bottom: 12px;
			border-radius: 8px;
			${sender === 'user' ? 
				'background: #0e639c; color: white; margin-left: 40px;' : 
				'background: #2d2d2d; color: #ccc; margin-right: 40px;'}
		`;

		const senderLabel = document.createElement('div');
		senderLabel.style.cssText = `
			font-weight: bold;
			margin-bottom: 6px;
			font-size: 12px;
			opacity: 0.8;
		`;
		senderLabel.textContent = sender === 'user' ? 'You' : '🤖 AI Assistant';

		const content = document.createElement('div');
		content.textContent = text;

		msgDiv.appendChild(senderLabel);
		msgDiv.appendChild(content);
		this.chatMessages.appendChild(msgDiv);
		this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
	}

	private generateAIResponse(message: string): string {
		const lowerMessage = message.toLowerCase();

		if (lowerMessage.includes('@explain')) {
			return 'To explain code, select the code first and then type @explain. I\'ll analyze it and explain what it does.';
		}

		if (lowerMessage.includes('@fix')) {
			return 'To fix bugs, select the problematic code and type @fix. I\'ll analyze it and suggest fixes.';
		}

		if (lowerMessage.includes('@refactor')) {
			return 'To refactor code, select the code and type @refactor. I\'ll suggest improvements.';
		}

		if (lowerMessage.includes('@code')) {
			return 'To reference code, select it in the editor first. I\'ll include it in my analysis.';
		}

		if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
			return 'Hello! I\'m your AI assistant in ADHICODE. I can help you with code completion, debugging, refactoring, and more. What would you like to work on?';
		}

		if (lowerMessage.includes('help')) {
			return 'Available commands:\n• @code - Reference selected code\n• @explain - Explain code\n• @fix - Fix bugs\n• @refactor - Refactor code\n\nYou can also ask me anything about programming!';
		}

		return `I received your message: "${message}"\n\nTo use AI features:\n1. Select code in the editor\n2. Use @commands or ask questions\n\nNote: This is a demo. Full AI integration with Ollama/cloud APIs coming soon!`;
	}

	getContainer(): HTMLElement | null {
		return this.container;
	}
}