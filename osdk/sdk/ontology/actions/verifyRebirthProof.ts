import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyRebirthProof {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    circuitInputHash: {
      displayName: 'CircuitInputHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    circuitOutputHash: {
      displayName: 'CircuitOutputHash';
      multiplicity: false;
      nullable: false;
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nullifierHash: {
      displayName: 'NullifierHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proofId: {
      displayName: 'ProofId';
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
    verificationTimestamp: {
      displayName: 'VerificationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Triggers on-chain verification of a rebirth non-linkability proof using the RebirthVerifier contract.
   */
  export interface Params {
    readonly circuitInputHash: ActionParam.PrimitiveType<'string'>;

    readonly circuitOutputHash: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nullifierHash: ActionParam.PrimitiveType<'string'>;

    readonly proofId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers on-chain verification of a rebirth non-linkability proof using the RebirthVerifier contract.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyRebirthProof.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyRebirthProof.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers on-chain verification of a rebirth non-linkability proof using the RebirthVerifier contract.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} circuitInputHash
 * @param {ActionParam.PrimitiveType<"string">} circuitOutputHash
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} nullifierHash
 * @param {ActionParam.PrimitiveType<"string">} proofId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verificationTimestamp]
 */
export interface verifyRebirthProof extends ActionDefinition<verifyRebirthProof.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyRebirthProof';
    description: 'Triggers on-chain verification of a rebirth non-linkability proof using the RebirthVerifier contract.';
    displayName: 'Verify Rebirth Proof';
    modifiedEntities: {
      RebirthProof: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyRebirthProof.ParamsDefinition;
    rid: 'ri.action.verify-rebirth-proof';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-rebirth-proof';

    signatures: verifyRebirthProof.Signatures;
  };
  apiName: 'verifyRebirthProof';
  type: 'action';
  unsanitizedApiName: 'verify-rebirth-proof';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyRebirthProof: verifyRebirthProof = {
  apiName: 'verifyRebirthProof',
  type: 'action',
  unsanitizedApiName: 'verify-rebirth-proof',
  osdkMetadata: $osdkMetadata,
};
