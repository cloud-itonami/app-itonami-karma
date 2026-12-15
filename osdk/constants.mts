export const REPO_FULL_NAME = "cloud-itonami/app-itonami-karma" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-karma-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.karmaanchorprotocol" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKarma" as const;
export const ONTOLOGY_DISPLAY_NAME = "Karma Anchor Protocol Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for on-chain karma anchoring, rebirth non-linkability verification, and graph-based karma ledger operations." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/karma-anchor-protocol-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KarmaAnchorRecord": "anchorId",
  "RebirthProof": "proofId",
  "KarmaGraphNode": "nodeId",
  "KarmaLedgerEntry": "entryId",
  "RebirthSession": "sessionId"
} as const;
export const ACTION_BINDINGS = {
  "record-karma-anchor": {
    "objectType": "KarmaAnchorRecord",
    "primaryKey": "anchorId"
  },
  "verify-rebirth-proof": {
    "objectType": "RebirthProof",
    "primaryKey": "proofId"
  },
  "initiate-rebirth-session": {
    "objectType": "RebirthSession",
    "primaryKey": "sessionId"
  },
  "settle-ledger-entry": {
    "objectType": "KarmaLedgerEntry",
    "primaryKey": "entryId"
  },
  "activate-graph-node": {
    "objectType": "KarmaGraphNode",
    "primaryKey": "nodeId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
