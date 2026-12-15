import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6311-identity under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIdentityServicePlan = defineObject({
  apiName: "IdentityServicePlan",
  displayName: "Identity Service Plan",
  pluralDisplayName: "Identity Service Plans",
  description: "A sellable hosting plan for the identity service, defined in pricing.edn with status, gates, and pricing parameters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planName: str(),
    isicCode: str(),
    status: str(),
    unitPrice: dbl(),
    sellable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeteringRecord = defineObject({
  apiName: "MeteringRecord",
  displayName: "Metering Record",
  pluralDisplayName: "Metering Records",
  description: "A single measurement of identity-service usage against a plan, used to compute invoices.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    measurementValue: dbl(),
    measurementUnit: str(),
    meteringPeriod: str(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInvoiceDocument = defineObject({
  apiName: "InvoiceDocument",
  displayName: "Invoice Document",
  pluralDisplayName: "Invoice Documents",
  description: "A financial invoice generated from metering records multiplied by plan pricing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    invoiceNumber: str(),
    totalAmount: dbl(),
    currency: str(),
    issuedAt: ts(),
    paid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDidAuthority = defineObject({
  apiName: "DidAuthority",
  displayName: "DID Authority",
  pluralDisplayName: "DID Authoritys",
  description: "The immutable DID authority layer (did:web:kotobase.net) that never moves per ADR-2608039950.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    authorityType: str(),
    immutable: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuthenticationService = defineObject({
  apiName: "AuthenticationService",
  displayName: "Authentication Service",
  pluralDisplayName: "Authentication Services",
  description: "The infrastructure-layer identity service (authn.kotobase.net) that knows nothing about money.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serviceEndpoint: str(),
    passkeySupport: bool(),
    operationalStatus: str(),
    lastHealthCheck: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPricingGate = defineObject({
  apiName: "PricingGate",
  displayName: "Pricing Gate",
  pluralDisplayName: "Pricing Gates",
  description: "A single gate from ADR-2608110200 that must pass before a plan becomes sellable.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateName: str(),
    adrReference: str(),
    isOpen: bool(),
    reviewedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPlanMeteringRecords = defineLink({
  apiName: "planMeteringRecords",
  one: {
    object: objIdentityServicePlan,
    metadata: {
      apiName: "meteringRecords",
      displayName: "meteringRecords",
      pluralDisplayName: "meteringRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeteringRecord,
    metadata: {
      apiName: "plan",
      displayName: "plan",
      pluralDisplayName: "plan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMeteringInvoice = defineLink({
  apiName: "meteringInvoice",
  one: {
    object: objMeteringRecord,
    metadata: {
      apiName: "invoices",
      displayName: "invoices",
      pluralDisplayName: "invoices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInvoiceDocument,
    metadata: {
      apiName: "meteringRecord",
      displayName: "meteringRecord",
      pluralDisplayName: "meteringRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServiceDidAuthority = defineLink({
  apiName: "serviceDidAuthority",
  one: {
    object: objAuthenticationService,
    metadata: {
      apiName: "didAuthorities",
      displayName: "didAuthorities",
      pluralDisplayName: "didAuthorities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDidAuthority,
    metadata: {
      apiName: "service",
      displayName: "service",
      pluralDisplayName: "service",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlanPricingGates = defineLink({
  apiName: "planPricingGates",
  one: {
    object: objIdentityServicePlan,
    metadata: {
      apiName: "pricingGates",
      displayName: "pricingGates",
      pluralDisplayName: "pricingGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPricingGate,
    metadata: {
      apiName: "plan",
      displayName: "plan",
      pluralDisplayName: "plan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInvoiceServicePlan = defineLink({
  apiName: "invoiceServicePlan",
  one: {
    object: objInvoiceDocument,
    metadata: {
      apiName: "plans",
      displayName: "plans",
      pluralDisplayName: "plans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentityServicePlan,
    metadata: {
      apiName: "invoice",
      displayName: "invoice",
      pluralDisplayName: "invoice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionEvaluatePlanSellability = defineCreateObjectAction({
  objectType: objIdentityServicePlan,
  apiName: "evaluate-plan-sellability",
  displayName: "Evaluate Plan Sellability",
  description: "Re-evaluates whether all pricing gates have passed and updates the sellable flag on the plan.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planName: reqStr(),
    isicCode: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordMeteringMeasurement = defineCreateObjectAction({
  objectType: objMeteringRecord,
  apiName: "record-metering-measurement",
  displayName: "Record Metering Measurement",
  description: "Appends a new metering measurement record against the active plan for the current billing period.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    measurementValue: reqDbl(),
    measurementUnit: reqStr(),
    meteringPeriod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateInvoiceFromMetering = defineCreateObjectAction({
  objectType: objInvoiceDocument,
  apiName: "generate-invoice-from-metering",
  displayName: "Generate Invoice from Metering",
  description: "Computes totalAmount by multiplying metering measurements by the plan unitPrice and issues a new invoice.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    invoiceNumber: reqStr(),
    totalAmount: reqDbl(),
    currency: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReviewPricingGate = defineCreateObjectAction({
  objectType: objPricingGate,
  apiName: "review-pricing-gate",
  displayName: "Review Pricing Gate",
  description: "Updates the isOpen status of a pricing gate after a review and records the review timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateName: reqStr(),
    adrReference: reqStr(),
    isOpen: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterDidAuthority = defineCreateObjectAction({
  objectType: objDidAuthority,
  apiName: "register-did-authority",
  displayName: "Register DID Authority",
  description: "Registers a new DID authority endpoint and marks it as immutable per ADR-2608039950.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didIdentifier: reqStr(),
    authorityType: reqStr(),
    immutable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
