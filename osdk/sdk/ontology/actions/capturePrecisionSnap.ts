import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace capturePrecisionSnap {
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
    lastSnapAt: {
      displayName: 'LastSnapAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    snapCount: {
      displayName: 'SnapCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    snapType: {
      displayName: 'SnapType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tolerance: {
      displayName: 'Tolerance';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Records a new snap event when a user snaps a point to a geometric reference during sketch editing.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastSnapAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly snapCount: ActionParam.PrimitiveType<'integer'>;

    readonly snapType: ActionParam.PrimitiveType<'string'>;

    readonly tolerance: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new snap event when a user snaps a point to a geometric reference during sketch editing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: capturePrecisionSnap.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<capturePrecisionSnap.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new snap event when a user snaps a point to a geometric reference during sketch editing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSnapAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} snapCount
 * @param {ActionParam.PrimitiveType<"string">} snapType
 * @param {ActionParam.PrimitiveType<"double">} tolerance
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface capturePrecisionSnap extends ActionDefinition<capturePrecisionSnap.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'capturePrecisionSnap';
    description: 'Records a new snap event when a user snaps a point to a geometric reference during sketch editing.';
    displayName: 'Capture Precision Snap';
    modifiedEntities: {
      PrecisionSnap: {
        created: true;
        modified: false;
      };
    };
    parameters: capturePrecisionSnap.ParamsDefinition;
    rid: 'ri.action.capture-precision-snap';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-precision-snap';

    signatures: capturePrecisionSnap.Signatures;
  };
  apiName: 'capturePrecisionSnap';
  type: 'action';
  unsanitizedApiName: 'capture-precision-snap';
  osdkMetadata: typeof $osdkMetadata;
}

export const capturePrecisionSnap: capturePrecisionSnap = {
  apiName: 'capturePrecisionSnap',
  type: 'action',
  unsanitizedApiName: 'capture-precision-snap',
  osdkMetadata: $osdkMetadata,
};
