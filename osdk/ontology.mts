import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKarmaAnchorRecord = defineObject({
  apiName: "KarmaAnchorRecord",
  displayName: "Karma Anchor Record",
  pluralDisplayName: "Karma Anchor Records",
  description: "Immutable on-chain anchor binding a karma score to a specific graph node at a given block height.",
  primaryKeyPropertyApiName: "anchorId",
  titlePropertyApiName: "anchorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    anchorId: str(),
    blockHeight: int(),
    karmaScore: dbl(),
    anchorDigest: str(),
    recordedAt: ts(),
    anchorConfirmed: bool(),
    contractId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKarmaGraphNode = defineObject({
  apiName: "KarmaGraphNode",
  displayName: "Karma Graph Node",
  pluralDisplayName: "Karma Graph Nodes",
  description: "A vertex in the karma interaction graph representing an agent or entity with associated reputation.",
  primaryKeyPropertyApiName: "nodeId",
  titlePropertyApiName: "nodeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    nodeId: str(),
    nodeName: str(),
    nodeType: str(),
    currentKarma: dbl(),
    isActive: bool(),
    activatedAt: ts(),
    anchorId: str(),
    sessionId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKarmaLedgerEntry = defineObject({
  apiName: "KarmaLedgerEntry",
  displayName: "Karma Ledger Entry",
  pluralDisplayName: "Karma Ledger Entrys",
  description: "A single immutable entry in the karma ledger recording a karma transfer or adjustment.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    fromNodeId: str(),
    toNodeId: str(),
    karmaAmount: dbl(),
    settledAt: ts(),
    isSettled: bool(),
    nodeId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRebirthSession = defineObject({
  apiName: "RebirthSession",
  displayName: "Rebirth Session",
  pluralDisplayName: "Rebirth Sessions",
  description: "A session tracking the lifecycle of a non-linkable rebirth event for a karma graph node.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    originNodeId: str(),
    targetNodeId: str(),
    sessionStatus: str(),
    initiatedAt: ts(),
    isNonLinkable: bool(),
    proofId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRebirthProof = defineObject({
  apiName: "RebirthProof",
  displayName: "Rebirth Proof",
  pluralDisplayName: "Rebirth Proofs",
  description: "A cryptographic proof generated by the rebirth circuit verifying non-linkability of a rebirth event.",
  primaryKeyPropertyApiName: "proofId",
  titlePropertyApiName: "proofId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proofId: str(),
    sessionId: str(),
    proofDigest: str(),
    circuitOutput: str(),
    verifiedAt: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKarmaAnchorContract = defineObject({
  apiName: "KarmaAnchorContract",
  displayName: "Karma Anchor Contract",
  pluralDisplayName: "Karma Anchor Contracts",
  description: "A deployed Solidity smart contract instance responsible for anchoring karma records on-chain.",
  primaryKeyPropertyApiName: "contractId",
  titlePropertyApiName: "contractId",
  implementsInterfaces: interfaceMapping,
  properties: {
    contractId: str(),
    contractAddress: str(),
    chainId: int(),
    deployedAt: ts(),
    isDeployed: bool(),
    foundryProfile: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAnchorsGraphNode = defineLink({
  apiName: "anchorsGraphNode",
  one: {
    object: objKarmaAnchorRecord,
    metadata: {
      apiName: "anchoredNodes",
      displayName: "anchoredNodes",
      pluralDisplayName: "anchoredNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKarmaGraphNode,
    metadata: {
      apiName: "anchorRecords",
      displayName: "anchorRecords",
      pluralDisplayName: "anchorRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "anchorId",
});

export const linkOriginatesLedgerEntry = defineLink({
  apiName: "originatesLedgerEntry",
  one: {
    object: objKarmaGraphNode,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKarmaLedgerEntry,
    metadata: {
      apiName: "sourceNode",
      displayName: "sourceNode",
      pluralDisplayName: "sourceNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "nodeId",
});

export const linkBelongsRebirthSession = defineLink({
  apiName: "belongsRebirthSession",
  one: {
    object: objRebirthProof,
    metadata: {
      apiName: "proofs",
      displayName: "proofs",
      pluralDisplayName: "proofs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRebirthSession,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proofId",
});

export const linkRebirthsGraphNode = defineLink({
  apiName: "rebirthsGraphNode",
  one: {
    object: objRebirthSession,
    metadata: {
      apiName: "rebirthedNodes",
      displayName: "rebirthedNodes",
      pluralDisplayName: "rebirthedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKarmaGraphNode,
    metadata: {
      apiName: "rebirthSession",
      displayName: "rebirthSession",
      pluralDisplayName: "rebirthSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkDeploysAnchorContract = defineLink({
  apiName: "deploysAnchorContract",
  one: {
    object: objKarmaAnchorContract,
    metadata: {
      apiName: "anchorRecords",
      displayName: "anchorRecords",
      pluralDisplayName: "anchorRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKarmaAnchorRecord,
    metadata: {
      apiName: "deployingContract",
      displayName: "deployingContract",
      pluralDisplayName: "deployingContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "contractId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "karmaGraphAnchoringToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "karmaGraphAnchoringGovernedRecords",
      displayName: "karmaGraphAnchoringGovernedRecords",
      pluralDisplayName: "karmaGraphAnchoringGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKarmaAnchorRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "karmaGraphAnchoringToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "karmaGraphAnchoringDomainItems",
      displayName: "karmaGraphAnchoringDomainItems",
      pluralDisplayName: "karmaGraphAnchoringDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKarmaAnchorRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRecordKarmaAnchor = defineCreateObjectAction({
  objectType: objKarmaAnchorRecord,
  apiName: "record-karma-anchor",
  displayName: "Record Karma Anchor",
  description: "Creates a new immutable anchor record binding a karma score to a graph node at a specific block height.",
  status: "active",
  parameterConfiguration: {
    anchorId: reqStr(),
    blockHeight: reqInt(),
    karmaScore: reqDbl(),
    anchorDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGraphNode = defineCreateObjectAction({
  objectType: objKarmaGraphNode,
  apiName: "activate-graph-node",
  displayName: "Activate Graph Node",
  description: "Activates a karma graph node, making it eligible for karma ledger entries and anchoring.",
  status: "active",
  parameterConfiguration: {
    nodeId: reqStr(),
    nodeName: reqStr(),
    nodeType: reqStr(),
    currentKarma: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateRebirthSession = defineCreateObjectAction({
  objectType: objRebirthSession,
  apiName: "initiate-rebirth-session",
  displayName: "Initiate Rebirth Session",
  description: "Initiates a new non-linkable rebirth session for a graph node using the rebirth circuit.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    originNodeId: reqStr(),
    targetNodeId: reqStr(),
    sessionStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyRebirthProof = defineCreateObjectAction({
  objectType: objRebirthProof,
  apiName: "verify-rebirth-proof",
  displayName: "Verify Rebirth Proof",
  description: "Verifies a cryptographic proof generated by the rebirth circuit against the on-chain verifier.",
  status: "active",
  parameterConfiguration: {
    proofId: reqStr(),
    sessionId: reqStr(),
    proofDigest: reqStr(),
    circuitOutput: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleLedgerEntry = defineCreateObjectAction({
  objectType: objKarmaLedgerEntry,
  apiName: "settle-ledger-entry",
  displayName: "Settle Ledger Entry",
  description: "Settles a pending karma ledger entry, finalizing the karma transfer between nodes.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    fromNodeId: reqStr(),
    toNodeId: reqStr(),
    karmaAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
