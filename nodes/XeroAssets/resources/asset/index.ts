import type { INodeProperties } from 'n8n-workflow';

export const assetDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					]
				}
			},
			"options": [
				{
					"name": "Get Asset Types",
					"value": "Get Asset Types",
					"action": "searches fixed asset types",
					"description": "By passing in the appropriate options, you can search for available fixed asset types in the system",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/AssetTypes"
						}
					}
				},
				{
					"name": "Create Asset Type",
					"value": "Create Asset Type",
					"action": "adds a fixed asset type",
					"description": "Adds an fixed asset type to the system",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/AssetTypes"
						}
					}
				},
				{
					"name": "Get Assets",
					"value": "Get Assets",
					"action": "searches fixed asset",
					"description": "By passing in the appropriate options, you can search for available fixed asset in the system",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/Assets"
						}
					}
				},
				{
					"name": "Create Asset",
					"value": "Create Asset",
					"action": "adds a fixed asset",
					"description": "Adds an asset to the system",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/Assets"
						}
					}
				},
				{
					"name": "Get Asset By Id",
					"value": "Get Asset By Id",
					"action": "Retrieves fixed asset by id",
					"description": "By passing in the appropriate asset id, you can search for\na specific fixed asset in the system\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/Assets/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Asset Settings",
					"value": "Get Asset Settings",
					"action": "searches fixed asset settings",
					"description": "By passing in the appropriate options, you can search for available fixed asset types in the system",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/Settings"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /AssetTypes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Get Asset Types"
					]
				}
			}
		},
		{
			"displayName": "POST /AssetTypes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Create Asset Type"
					]
				}
			}
		},
		{
			"displayName": "Accumulated Depreciation Account Id",
			"name": "accumulatedDepreciationAccountId",
			"type": "string",
			"default": "ca4c6b39-4f4f-43e8-98da-5e1f350a6694",
			"description": "The account for accumulated depreciation of fixed assets of this type",
			"routing": {
				"send": {
					"property": "accumulatedDepreciationAccountId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Create Asset Type"
					]
				}
			}
		},
		{
			"displayName": "Asset Type Id",
			"name": "assetTypeId",
			"type": "string",
			"default": "5da209c5-5e19-4a43-b925-71b776c49ced",
			"description": "Xero generated unique identifier for asset types",
			"routing": {
				"send": {
					"property": "assetTypeId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Create Asset Type"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Asset Type Name",
			"name": "assetTypeName",
			"type": "string",
			"default": "Computer Equipment",
			"description": "The name of the asset type",
			"routing": {
				"send": {
					"property": "assetTypeName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Create Asset Type"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Book Depreciation Setting",
			"name": "bookDepreciationSetting",
			"type": "string",
			"default": {
				"averagingMethod": "ActualDays",
				"bookEffectiveDateOfChangeId": "68f17094-af97-4f1b-b36b-013b45b6ad3c",
				"depreciableObjectId": "68f17094-af97-4f1b-b36b-013b45b6ad3c",
				"depreciableObjectType": "Asset",
				"depreciationCalculationMethod": "None",
				"depreciationMethod": "StraightLine",
				"depreciationRate": 0.05,
				"effectiveLifeYears": 5
			},
			"routing": {
				"send": {
					"property": "bookDepreciationSetting",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Create Asset Type"
					]
				}
			}
		},
		{
			"displayName": "Depreciation Expense Account Id",
			"name": "depreciationExpenseAccountId",
			"type": "string",
			"default": "b23fc79b-d66b-44b0-a240-e138e086fcbc",
			"description": "The expense account for the depreciation of fixed assets of this type",
			"routing": {
				"send": {
					"property": "depreciationExpenseAccountId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Create Asset Type"
					]
				}
			}
		},
		{
			"displayName": "Fixed Asset Account Id",
			"name": "fixedAssetAccountId",
			"type": "string",
			"default": "24e260f1-bfc4-4766-ad7f-8a8ce01de879",
			"description": "The asset account for fixed assets of this type",
			"routing": {
				"send": {
					"property": "fixedAssetAccountId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Create Asset Type"
					]
				}
			}
		},
		{
			"displayName": "Locks",
			"name": "locks",
			"type": "number",
			"default": 33,
			"description": "All asset types that have accumulated depreciation for any assets that use them are deemed ‘locked’ and cannot be removed.",
			"routing": {
				"send": {
					"property": "locks",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Create Asset Type"
					]
				}
			}
		},
		{
			"displayName": "GET /Assets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Get Assets"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"required": true,
			"description": "Required when retrieving a collection of assets. See Asset Status Codes",
			"default": "DRAFT",
			"type": "options",
			"options": [
				{
					"name": "DRAFT",
					"value": "DRAFT"
				},
				{
					"name": "REGISTERED",
					"value": "REGISTERED"
				},
				{
					"name": "DISPOSED",
					"value": "DISPOSED"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Get Assets"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "Results are paged. This specifies which page of the results to return. The default page is 1.",
			"default": 1,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Get Assets"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "The number of records returned per page. By default the number of records returned is 10.",
			"default": 5,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Get Assets"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "Requests can be ordered by AssetType, AssetName, AssetNumber, PurchaseDate and PurchasePrice. If the asset status is DISPOSED it also allows DisposalDate and DisposalPrice.",
			"default": "AssetName",
			"type": "options",
			"options": [
				{
					"name": "Asset Type",
					"value": "AssetType"
				},
				{
					"name": "Asset Name",
					"value": "AssetName"
				},
				{
					"name": "Asset Number",
					"value": "AssetNumber"
				},
				{
					"name": "Purchase Date",
					"value": "PurchaseDate"
				},
				{
					"name": "Purchase Price",
					"value": "PurchasePrice"
				},
				{
					"name": "Disposal Date",
					"value": "DisposalDate"
				},
				{
					"name": "Disposal Price",
					"value": "DisposalPrice"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "orderBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Get Assets"
					]
				}
			}
		},
		{
			"displayName": "Sort Direction",
			"name": "sortDirection",
			"description": "ASC or DESC",
			"default": "ASC",
			"type": "options",
			"options": [
				{
					"name": "Asc",
					"value": "asc"
				},
				{
					"name": "Desc",
					"value": "desc"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "sortDirection",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Get Assets"
					]
				}
			}
		},
		{
			"displayName": "Filter By",
			"name": "filterBy",
			"description": "A string that can be used to filter the list to only return assets containing the text. Checks it against the AssetName, AssetNumber, Description and AssetTypeName fields.",
			"default": "Company Car",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filterBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Get Assets"
					]
				}
			}
		},
		{
			"displayName": "POST /Assets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Create Asset"
					]
				}
			}
		},
		{
			"displayName": "Accounting Book Value",
			"name": "accountingBookValue",
			"type": "number",
			"default": 0,
			"description": "The accounting value of the asset",
			"routing": {
				"send": {
					"property": "accountingBookValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Create Asset"
					]
				}
			}
		},
		{
			"displayName": "Asset Id",
			"name": "assetId",
			"type": "string",
			"default": "3b5b3a38-5649-495f-87a1-14a4e5918634",
			"description": "The Xero-generated Id for the asset",
			"routing": {
				"send": {
					"property": "assetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Create Asset"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Asset Name",
			"name": "assetName",
			"type": "string",
			"default": "Awesome Truck 3",
			"description": "The name of the asset",
			"routing": {
				"send": {
					"property": "assetName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Create Asset"
					]
				}
			}
		},
		{
			"displayName": "Asset Number",
			"name": "assetNumber",
			"type": "string",
			"default": "FA-0013",
			"description": "Must be unique.",
			"routing": {
				"send": {
					"property": "assetNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Create Asset"
					]
				}
			}
		},
		{
			"displayName": "Asset Status",
			"name": "assetStatus",
			"type": "options",
			"default": "Draft",
			"description": "See Asset Status Codes.",
			"options": [
				{
					"name": "Draft",
					"value": "Draft"
				},
				{
					"name": "Registered",
					"value": "Registered"
				},
				{
					"name": "Disposed",
					"value": "Disposed"
				}
			],
			"routing": {
				"send": {
					"property": "assetStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Create Asset"
					]
				}
			}
		},
		{
			"displayName": "Asset Type Id",
			"name": "assetTypeId",
			"type": "string",
			"default": "3b5b3a38-5649-495f-87a1-14a4e5918634",
			"description": "The Xero-generated Id for the asset type",
			"routing": {
				"send": {
					"property": "assetTypeId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Create Asset"
					]
				}
			}
		},
		{
			"displayName": "Book Depreciation Detail",
			"name": "bookDepreciationDetail",
			"type": "string",
			"default": {
				"costLimit": 9000,
				"currentAccumDepreciationAmount": 5,
				"currentCapitalGain": 5.25,
				"currentGainLoss": 10.5,
				"depreciationStartDate": "2015-07-01T00:00:00",
				"priorAccumDepreciationAmount": 0.45,
				"residualValue": 10000
			},
			"routing": {
				"send": {
					"property": "bookDepreciationDetail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Create Asset"
					]
				}
			}
		},
		{
			"displayName": "Book Depreciation Setting",
			"name": "bookDepreciationSetting",
			"type": "string",
			"default": {
				"averagingMethod": "ActualDays",
				"bookEffectiveDateOfChangeId": "68f17094-af97-4f1b-b36b-013b45b6ad3c",
				"depreciableObjectId": "68f17094-af97-4f1b-b36b-013b45b6ad3c",
				"depreciableObjectType": "Asset",
				"depreciationCalculationMethod": "None",
				"depreciationMethod": "StraightLine",
				"depreciationRate": 0.05,
				"effectiveLifeYears": 5
			},
			"routing": {
				"send": {
					"property": "bookDepreciationSetting",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Create Asset"
					]
				}
			}
		},
		{
			"displayName": "Can Rollback",
			"name": "canRollback",
			"type": "boolean",
			"default": true,
			"description": "Boolean to indicate whether depreciation can be rolled back for this asset individually. This is true if it doesn't have 'legacy' journal entries and if there is no lock period that would prevent this asset from rolling back.",
			"routing": {
				"send": {
					"property": "canRollback",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Create Asset"
					]
				}
			}
		},
		{
			"displayName": "Disposal Date",
			"name": "disposalDate",
			"type": "string",
			"default": "2020-07-01T00:00:00",
			"description": "The date the asset was disposed",
			"routing": {
				"send": {
					"property": "disposalDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Create Asset"
					]
				}
			}
		},
		{
			"displayName": "Disposal Price",
			"name": "disposalPrice",
			"type": "number",
			"default": "1.0000",
			"description": "The price the asset was disposed at",
			"routing": {
				"send": {
					"property": "disposalPrice",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Create Asset"
					]
				}
			}
		},
		{
			"displayName": "Is Delete Enabled For Date",
			"name": "isDeleteEnabledForDate",
			"type": "boolean",
			"default": true,
			"description": "Boolean to indicate whether delete is enabled",
			"routing": {
				"send": {
					"property": "isDeleteEnabledForDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Create Asset"
					]
				}
			}
		},
		{
			"displayName": "Purchase Date",
			"name": "purchaseDate",
			"type": "string",
			"default": "2015-07-01T00:00:00",
			"description": "The date the asset was purchased YYYY-MM-DD",
			"routing": {
				"send": {
					"property": "purchaseDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Create Asset"
					]
				}
			}
		},
		{
			"displayName": "Purchase Price",
			"name": "purchasePrice",
			"type": "number",
			"default": "1000.0000",
			"description": "The purchase price of the asset",
			"routing": {
				"send": {
					"property": "purchasePrice",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Create Asset"
					]
				}
			}
		},
		{
			"displayName": "Serial Number",
			"name": "serialNumber",
			"type": "string",
			"default": "ca4c6b39-4f4f-43e8-98da-5e1f350a6694",
			"description": "The asset's serial number",
			"routing": {
				"send": {
					"property": "serialNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Create Asset"
					]
				}
			}
		},
		{
			"displayName": "Warranty Expiry Date",
			"name": "warrantyExpiryDate",
			"type": "string",
			"default": "ca4c6b39-4f4f-43e8-98da-5e1f350a6694",
			"description": "The date the asset’s warranty expires (if needed) YYYY-MM-DD",
			"routing": {
				"send": {
					"property": "warrantyExpiryDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Create Asset"
					]
				}
			}
		},
		{
			"displayName": "GET /Assets/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Get Asset By Id"
					]
				}
			}
		},
		{
			"displayName": "Id",
			"name": "id",
			"required": true,
			"description": "fixed asset id for single object",
			"default": "4f7bcdcb-5ec1-4258-9558-19f662fccdfe",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Get Asset By Id"
					]
				}
			}
		},
		{
			"displayName": "GET /Settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Asset"
					],
					"operation": [
						"Get Asset Settings"
					]
				}
			}
		},
];
