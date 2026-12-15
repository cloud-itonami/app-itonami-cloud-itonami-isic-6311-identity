export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6311-identity" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-631-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiidentityhosting" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6311Identi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Identity Hosting Business Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the business layer of a passkey-first, DID-native identity hosting service under ISIC Rev.4 6311, covering pricing, metering, invoices, and the three-layer architecture (authority, servic" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-identity-hosting-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IdentityServicePlan": "entityId",
  "MeteringRecord": "entityId",
  "InvoiceDocument": "entityId",
  "DidAuthority": "entityId",
  "AuthenticationService": "entityId",
  "PricingGate": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "evaluate-plan-sellability": {
    "objectType": "IdentityServicePlan",
    "primaryKey": "entityId"
  },
  "record-metering-measurement": {
    "objectType": "MeteringRecord",
    "primaryKey": "entityId"
  },
  "generate-invoice-from-metering": {
    "objectType": "InvoiceDocument",
    "primaryKey": "entityId"
  },
  "review-pricing-gate": {
    "objectType": "PricingGate",
    "primaryKey": "entityId"
  },
  "register-did-authority": {
    "objectType": "DidAuthority",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
