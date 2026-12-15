export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6622" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-662-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.insuranceintermediationisic6622" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6622" as const;
export const ONTOLOGY_DISPLAY_NAME = "Insurance Intermediation Governor" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 6622 (Activities of insurance agents and brokers) covering placement intake, quote comparison, commission disclosure, and jurisdictional licensing compliance across a Broker-LL" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/insurance-intermediation-isic-6622-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PlacementIntake": "entityId",
  "QuoteComparison": "entityId",
  "CommissionDisclosure": "entityId",
  "ProducerLicense": "entityId",
  "GovernorDecision": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "capture-placement-intake": {
    "objectType": "PlacementIntake",
    "primaryKey": "entityId"
  },
  "render-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "file-commission-disclosure": {
    "objectType": "CommissionDisclosure",
    "primaryKey": "entityId"
  },
  "renew-producer-license": {
    "objectType": "ProducerLicense",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
