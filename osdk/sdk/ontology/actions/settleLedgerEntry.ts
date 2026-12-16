import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleLedgerEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fromNodeId: {
      displayName: 'FromNodeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSettled: {
      displayName: 'IsSettled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    karmaAmount: {
      displayName: 'KarmaAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    nodeId: {
      displayName: 'NodeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    toNodeId: {
      displayName: 'ToNodeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Settles a pending karma ledger entry, finalizing the karma transfer between nodes.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fromNodeId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSettled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly karmaAmount: ActionParam.PrimitiveType<'double'>;

    readonly nodeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly settledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly toNodeId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Settles a pending karma ledger entry, finalizing the karma transfer between nodes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleLedgerEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleLedgerEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Settles a pending karma ledger entry, finalizing the karma transfer between nodes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fromNodeId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSettled]
 * @param {ActionParam.PrimitiveType<"double">} karmaAmount
 * @param {ActionParam.PrimitiveType<"string">} [nodeId]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [settledAt]
 * @param {ActionParam.PrimitiveType<"string">} toNodeId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleLedgerEntry extends ActionDefinition<settleLedgerEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleLedgerEntry';
    description: 'Settles a pending karma ledger entry, finalizing the karma transfer between nodes.';
    displayName: 'Settle Ledger Entry';
    modifiedEntities: {
      KarmaLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: settleLedgerEntry.ParamsDefinition;
    rid: 'ri.action.settle-ledger-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-ledger-entry';

    signatures: settleLedgerEntry.Signatures;
  };
  apiName: 'settleLedgerEntry';
  type: 'action';
  unsanitizedApiName: 'settle-ledger-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleLedgerEntry: settleLedgerEntry = {
  apiName: 'settleLedgerEntry',
  type: 'action',
  unsanitizedApiName: 'settle-ledger-entry',
  osdkMetadata: $osdkMetadata,
};
