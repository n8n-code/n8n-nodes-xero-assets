import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { assetDescription } from './resources/asset';

export class XeroAssets implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'xero-assets',
		name: 'N8nDevXeroAssets',
		icon: { light: 'file:./xero-assets.svg', dark: 'file:./xero-assets.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Assets API exposes fixed asset related functions of the Xero Accounting application and can be used for a variety of purposes such as creating assets, retrieving asset valuations etc',
		defaults: { name: 'xero-assets' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevXeroAssetsApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Asset",
					"value": "Asset",
					"description": ""
				}
			],
			"default": ""
		},
		...assetDescription
		],
	};
}
