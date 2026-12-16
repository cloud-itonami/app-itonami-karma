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
    anchorConfirmed: {
      displayName: 'AnchorConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    anchorDigest: {
      displayName: 'AnchorDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    anchorId: {
      displayName: 'AnchorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    blockHeight: {
      displayName: 'BlockHeight';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    contractId: {
      displayName: 'ContractId';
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
    karmaScore: {
      displayName: 'KarmaScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Creates a new immutable anchor record binding a karma score to a graph node at a specific block height.
   */
  export interface Params {
    readonly anchorConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly anchorDigest: ActionParam.PrimitiveType<'string'>;

    readonly anchorId: ActionParam.PrimitiveType<'string'>;

    readonly blockHeight: ActionParam.PrimitiveType<'integer'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly contractId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly karmaScore: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new immutable anchor record binding a karma score to a graph node at a specific block height.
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
 * Creates a new immutable anchor record binding a karma score to a graph node at a specific block height.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [anchorConfirmed]
 * @param {ActionParam.PrimitiveType<"string">} anchorDigest
 * @param {ActionParam.PrimitiveType<"string">} anchorId
 * @param {ActionParam.PrimitiveType<"integer">} blockHeight
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [contractId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} karmaScore
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordKarmaAnchor extends ActionDefinition<recordKarmaAnchor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordKarmaAnchor';
    description: 'Creates a new immutable anchor record binding a karma score to a graph node at a specific block height.';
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
