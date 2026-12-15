import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordFeatureHistory {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appliedAt: {
      displayName: 'AppliedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    entityId: {
      displayName: 'EntityId';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isReplayable: {
      displayName: 'IsReplayable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operationKind: {
      displayName: 'OperationKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sequenceNumber: {
      displayName: 'SequenceNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Append a new immutable entry to the parametric feature tree for non-destructive editing and replay.
   */
  export interface Params {
    readonly appliedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReplayable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operationKind: ActionParam.PrimitiveType<'string'>;

    readonly sequenceNumber: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Append a new immutable entry to the parametric feature tree for non-destructive editing and replay.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordFeatureHistory.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordFeatureHistory.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Append a new immutable entry to the parametric feature tree for non-destructive editing and replay.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} appliedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReplayable]
 * @param {ActionParam.PrimitiveType<"string">} operationKind
 * @param {ActionParam.PrimitiveType<"integer">} sequenceNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordFeatureHistory extends ActionDefinition<recordFeatureHistory.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordFeatureHistory';
    description: 'Append a new immutable entry to the parametric feature tree for non-destructive editing and replay.';
    displayName: 'Record Feature History';
    modifiedEntities: {
      FeatureHistoryEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: recordFeatureHistory.ParamsDefinition;
    rid: 'ri.action.record-feature-history';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-feature-history';

    signatures: recordFeatureHistory.Signatures;
  };
  apiName: 'recordFeatureHistory';
  type: 'action';
  unsanitizedApiName: 'record-feature-history';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordFeatureHistory: recordFeatureHistory = {
  apiName: 'recordFeatureHistory',
  type: 'action',
  unsanitizedApiName: 'record-feature-history',
  osdkMetadata: $osdkMetadata,
};
