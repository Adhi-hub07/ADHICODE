import { Registry } from 'vs/platform/registry/common/platform';
import { IWorkbenchContributionsRegistry, Extensions as WorkbenchExtensions } from 'vs/workbench/common/contributions';
import { AIChatViewPart } from 'vs/workbench/contrib/aiChat/browser/aiChatView';

// Register AI Chat contribution
const aiChatViewDescriptor = {
	id: 'workbench.view.aiChat',
	name: 'AI Chat',
	ctorDescriptor: AIChatViewPart,
	order: 1000,
};

// Register the contribution
Registry.as<IWorkbenchContributionsRegistry>(WorkbenchExtensions.Workbench).registerWorkbenchContribution('aiChat', aiChatViewDescriptor);