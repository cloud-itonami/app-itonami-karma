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
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cumulativeKarma: {
      displayName: 'CumulativeKarma';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    entryTimestamp: {
      displayName: 'EntryTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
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
    karmaDelta: {
      displayName: 'KarmaDelta';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    subjectAddress: {
      displayName: 'SubjectAddress';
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
   * Marks a karma ledger entry as settled, finalizing the cumulative karma calculation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cumulativeKarma: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly entryTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSettled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly karmaDelta: ActionParam.PrimitiveType<'integer'>;

    readonly subjectAddress: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a karma ledger entry as settled, finalizing the cumulative karma calculation.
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
 * Marks a karma ledger entry as settled, finalizing the cumulative karma calculation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} cumulativeKarma
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"timestamp">} [entryTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSettled]
 * @param {ActionParam.PrimitiveType<"integer">} karmaDelta
 * @param {ActionParam.PrimitiveType<"string">} subjectAddress
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleLedgerEntry extends ActionDefinition<settleLedgerEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleLedgerEntry';
    description: 'Marks a karma ledger entry as settled, finalizing the cumulative karma calculation.';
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
