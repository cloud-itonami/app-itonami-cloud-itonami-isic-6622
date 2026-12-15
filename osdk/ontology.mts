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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6622 under ADR-2608130100 and ADR-0093.",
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

export const objPlacementIntake = defineObject({
  apiName: "PlacementIntake",
  displayName: "Placement Intake",
  pluralDisplayName: "Placement Intakes",
  description: "A normalized record of a customer's insurance needs captured during the initial placement phase, including coverage type, risk profile, and jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    coverageType: str(),
    riskProfile: str(),
    jurisdictionCode: str(),
    intakeTimestamp: ts(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQuoteComparison = defineObject({
  apiName: "QuoteComparison",
  displayName: "Quote Comparison",
  pluralDisplayName: "Quote Comparisons",
  description: "A comparative analysis of insurance quotes gathered across multiple insurers for a given placement intake, including premium, coverage limits, and exclusions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    insurerName: str(),
    premiumAmount: dbl(),
    coverageLimit: dbl(),
    exclusionSummary: str(),
    quoteTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommissionDisclosure = defineObject({
  apiName: "CommissionDisclosure",
  displayName: "Commission Disclosure",
  pluralDisplayName: "Commission Disclosures",
  description: "A record documenting commission rates, disclosure obligations, and regulatory compliance for a specific insurance placement transaction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    commissionRate: dbl(),
    disclosureRequired: bool(),
    disclosureTimestamp: ts(),
    regulatoryBody: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProducerLicense = defineObject({
  apiName: "ProducerLicense",
  displayName: "Producer License",
  pluralDisplayName: "Producer Licenses",
  description: "A record tracking the licensing status of an insurance producer (agent or broker) within a specific jurisdiction, including renewal dates and compliance history.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    licenseNumber: str(),
    licenseStatus: str(),
    issueDate: ts(),
    expiryDate: ts(),
    jurisdictionCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An auditable decision record produced by the Insurance Intermediation Governor, evaluating whether a proposed placement action complies with licensing, commission disclosure, and j",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    rationale: str(),
    complianceScore: dbl(),
    decisionTimestamp: ts(),
    isEscalated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only entry in the audit ledger recording state transitions, governor decisions, and operator actions for full traceability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    payloadHash: str(),
    occurredAt: ts(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPlacementIntakeHasQuoteComparison = defineLink({
  apiName: "placementIntakeHasQuoteComparison",
  one: {
    object: objPlacementIntake,
    metadata: {
      apiName: "quoteComparisons",
      displayName: "quoteComparisons",
      pluralDisplayName: "quoteComparisons",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQuoteComparison,
    metadata: {
      apiName: "placementIntake",
      displayName: "placementIntake",
      pluralDisplayName: "placementIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlacementIntakeHasCommissionDisclosure = defineLink({
  apiName: "placementIntakeHasCommissionDisclosure",
  one: {
    object: objPlacementIntake,
    metadata: {
      apiName: "commissionDisclosures",
      displayName: "commissionDisclosures",
      pluralDisplayName: "commissionDisclosures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommissionDisclosure,
    metadata: {
      apiName: "placementIntake",
      displayName: "placementIntake",
      pluralDisplayName: "placementIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducerLicenseGovernsPlacementIntake = defineLink({
  apiName: "producerLicenseGovernsPlacementIntake",
  one: {
    object: objProducerLicense,
    metadata: {
      apiName: "placementIntakes",
      displayName: "placementIntakes",
      pluralDisplayName: "placementIntakes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlacementIntake,
    metadata: {
      apiName: "producerLicense",
      displayName: "producerLicense",
      pluralDisplayName: "producerLicense",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionEvaluatesPlacementIntake = defineLink({
  apiName: "governorDecisionEvaluatesPlacementIntake",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "placementIntakes",
      displayName: "placementIntakes",
      pluralDisplayName: "placementIntakes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlacementIntake,
    metadata: {
      apiName: "governorDecision",
      displayName: "governorDecision",
      pluralDisplayName: "governorDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditLedgerEntryRecordsGovernorDecision = defineLink({
  apiName: "auditLedgerEntryRecordsGovernorDecision",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "auditLedgerEntry",
      displayName: "auditLedgerEntry",
      pluralDisplayName: "auditLedgerEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCapturePlacementIntake = defineCreateObjectAction({
  objectType: objPlacementIntake,
  apiName: "capture-placement-intake",
  displayName: "Capture Placement Intake",
  description: "Creates a new PlacementIntake record from normalized customer needs data, validating jurisdiction and coverage type against the ISIC 6622 taxonomy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    coverageType: reqStr(),
    riskProfile: reqStr(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "render-governor-decision",
  displayName: "Render Governor Decision",
  description: "Invokes the Insurance Intermediation Governor to evaluate a placement intake against licensing, commission disclosure, and jurisdictional rules, producing an approve/reject/escalat",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    rationale: reqStr(),
    complianceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileCommissionDisclosure = defineCreateObjectAction({
  objectType: objCommissionDisclosure,
  apiName: "file-commission-disclosure",
  displayName: "File Commission Disclosure",
  description: "Records a commission disclosure event for a placement, enforcing jurisdictional disclosure requirements and timestamping the filing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commissionRate: reqDbl(),
    disclosureRequired: reqBool(),
    disclosureTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewProducerLicense = defineCreateObjectAction({
  objectType: objProducerLicense,
  apiName: "renew-producer-license",
  displayName: "Renew Producer License",
  description: "Initiates a license renewal workflow for a ProducerLicense, checking expiry date and updating license status accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    licenseNumber: reqStr(),
    licenseStatus: reqStr(),
    issueDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable entry to the audit ledger, capturing state transitions, governor decisions, or operator actions with cryptographic payload hashing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    payloadHash: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
