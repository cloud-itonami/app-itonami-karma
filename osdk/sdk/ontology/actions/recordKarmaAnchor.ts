import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordKarmaAnchor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anchorId: {
      displayName: 'AnchorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    anchorTimestamp: {
      displayName: 'AnchorTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    anchorTxHash: {
      displayName: 'AnchorTxHash';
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
      nullable: true;
      type: 'string';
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
    isImmutable: {
      displayName: 'IsImmutable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    karmaScore: {
      displayName: 'KarmaScore';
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
   * Creates a new immutable karma anchor record on-chain for a given subject address and karma score.
   */
  export interface Params {
    readonly anchorId: ActionParam.PrimitiveType<'string'>;

    readonly anchorTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly anchorTxHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isImmutable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly karmaScore: ActionParam.PrimitiveType<'integer'>;

    readonly subjectAddress: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new immutable karma anchor record on-chain for a given subject address and karma score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordKarmaAnchor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordKarmaAnchor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new immutable karma anchor record on-chain for a given subject address and karma score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} anchorId
 * @param {ActionParam.PrimitiveType<"timestamp">} anchorTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [anchorTxHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isImmutable]
 * @param {ActionParam.PrimitiveType<"integer">} karmaScore
 * @param {ActionParam.PrimitiveType<"string">} subjectAddress
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordKarmaAnchor extends ActionDefinition<recordKarmaAnchor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordKarmaAnchor';
    description: 'Creates a new immutable karma anchor record on-chain for a given subject address and karma score.';
    displayName: 'Record Karma Anchor';
    modifiedEntities: {
      KarmaAnchorRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordKarmaAnchor.ParamsDefinition;
    rid: 'ri.action.record-karma-anchor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-karma-anchor';

    signatures: recordKarmaAnchor.Signatures;
  };
  apiName: 'recordKarmaAnchor';
  type: 'action';
  unsanitizedApiName: 'record-karma-anchor';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordKarmaAnchor: recordKarmaAnchor = {
  apiName: 'recordKarmaAnchor',
  type: 'action',
  unsanitizedApiName: 'record-karma-anchor',
  osdkMetadata: $osdkMetadata,
};
