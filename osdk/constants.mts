export const REPO_FULL_NAME = "cloud-itonami/app-itonami-karma" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-karma-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.karmagraphanchoring" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKarma" as const;
export const ONTOLOGY_DISPLAY_NAME = "Karma Graph Anchoring Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for on-chain karma anchoring, rebirth verification, and graph-node lifecycle management within the Itonami karma system." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "karmaGraphAnchoringToRepositoryAnchor",
    "fromObject": "KarmaAnchorRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "karmaGraphAnchoringToCanonicalParent",
    "fromObject": "KarmaAnchorRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 0 as const;
export const SDK_PACKAGE_NAME = "@itonami/karma-graph-anchoring-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KarmaAnchorRecord": "anchorId",
  "KarmaGraphNode": "nodeId",
  "KarmaLedgerEntry": "entryId",
  "RebirthSession": "sessionId",
  "RebirthProof": "proofId",
  "KarmaAnchorContract": "contractId"
} as const;
export const ACTION_BINDINGS = {
  "record-karma-anchor": {
    "objectType": "KarmaAnchorRecord",
    "primaryKey": "anchorId"
  },
  "activate-graph-node": {
    "objectType": "KarmaGraphNode",
    "primaryKey": "nodeId"
  },
  "initiate-rebirth-session": {
    "objectType": "RebirthSession",
    "primaryKey": "sessionId"
  },
  "verify-rebirth-proof": {
    "objectType": "RebirthProof",
    "primaryKey": "proofId"
  },
  "settle-ledger-entry": {
    "objectType": "KarmaLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
