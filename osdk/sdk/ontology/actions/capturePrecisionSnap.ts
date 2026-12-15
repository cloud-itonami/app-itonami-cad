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
    referenceType: {
      displayName: 'ReferenceType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    snapX: {
      displayName: 'SnapX';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    snapY: {
      displayName: 'SnapY';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    snapZ: {
      displayName: 'SnapZ';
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
   * Record a snapping event during authoring, capturing the snapped coordinate and geometric reference.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly referenceType?: ActionParam.PrimitiveType<'string'> | null;

    readonly snapX: ActionParam.PrimitiveType<'double'>;

    readonly snapY: ActionParam.PrimitiveType<'double'>;

    readonly snapZ: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a snapping event during authoring, capturing the snapped coordinate and geometric reference.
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
 * Record a snapping event during authoring, capturing the snapped coordinate and geometric reference.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [referenceType]
 * @param {ActionParam.PrimitiveType<"double">} snapX
 * @param {ActionParam.PrimitiveType<"double">} snapY
 * @param {ActionParam.PrimitiveType<"double">} snapZ
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface capturePrecisionSnap extends ActionDefinition<capturePrecisionSnap.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'capturePrecisionSnap';
    description: 'Record a snapping event during authoring, capturing the snapped coordinate and geometric reference.';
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
