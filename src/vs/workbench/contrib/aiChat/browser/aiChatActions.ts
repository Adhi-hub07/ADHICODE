import { Action2, registerAction2 } from 'vs/platform/actions/common/actions';
import { KeybindingWeight } from 'vs/platform/keybinding/common/keybindingsRegistry';
import { KeyChord, KeyCode, KeyMod } from 'vs/base/common/keyCodes';
import { AIChatViewPart } from 'vs/workbench/contrib/aiChat/browser/aiChatView';

// Toggle AI Chat command
registerAction2(class ToggleAIChatAction extends Action2 {
	static readonly ID = 'adhicode.toggleAIChat';
	static readonly LABEL = 'Toggle AI Chat';

	constructor() {
		super({
			id: ToggleAIChatAction.ID,
			title: { value: ToggleAIChatAction.LABEL, original: 'Toggle AI Chat' },
			f1: [{ category: 'ADHICODE', id: ToggleAIChatAction.ID, title: ToggleAIChatAction.LABEL }],
			keybinding: {
				weight: KeybindingWeight.EditorContrib,
				primary: KeyChord(KeyMod.CtrlCmd | KeyCode.KeyK, KeyCode.KeyI)
			}
		});
	}

	async run(): Promise<void> {
		// Toggle AI Chat panel
		const chatContainer = document.querySelector('.ai-chat-container') as HTMLElement;
		if (chatContainer) {
			chatContainer.style.display = chatContainer.style.display === 'none' ? 'flex' : 'none';
		}
	}
});