import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace extrudeLoftSection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    booleanOperationType: {
      displayName: 'BooleanOperationType';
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
    isManifold: {
      displayName: 'IsManifold';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    surfaceArea: {
      displayName: 'SurfaceArea';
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
    volume: {
      displayName: 'Volume';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Extrude a loft section into a solid body via the geometry kernel, optionally applying a Boolean operation.
   */
  export interface Params {
    readonly booleanOperationType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isManifold?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly surfaceArea: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly volume: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Extrude a loft section into a solid body via the geometry kernel, optionally applying a Boolean operation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: extrudeLoftSection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<extrudeLoftSection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Extrude a loft section into a solid body via the geometry kernel, optionally applying a Boolean operation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} booleanOperationType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isManifold]
 * @param {ActionParam.PrimitiveType<"double">} surfaceArea
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} volume
 */
export interface extrudeLoftSection extends ActionDefinition<extrudeLoftSection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'extrudeLoftSection';
    description: 'Extrude a loft section into a solid body via the geometry kernel, optionally applying a Boolean operation.';
    displayName: 'Extrude Loft Section';
    modifiedEntities: {
      ExtrudedSolid: {
        created: true;
        modified: false;
      };
    };
    parameters: extrudeLoftSection.ParamsDefinition;
    rid: 'ri.action.extrude-loft-section';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'extrude-loft-section';

    signatures: extrudeLoftSection.Signatures;
  };
  apiName: 'extrudeLoftSection';
  type: 'action';
  unsanitizedApiName: 'extrude-loft-section';
  osdkMetadata: typeof $osdkMetadata;
}

export const extrudeLoftSection: extrudeLoftSection = {
  apiName: 'extrudeLoftSection',
  type: 'action',
  unsanitizedApiName: 'extrude-loft-section',
  osdkMetadata: $osdkMetadata,
};
