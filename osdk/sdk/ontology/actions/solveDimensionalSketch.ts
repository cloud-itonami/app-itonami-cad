import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace solveDimensionalSketch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    constraintCount: {
      displayName: 'ConstraintCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isSolved: {
      displayName: 'IsSolved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastSolvedAt: {
      displayName: 'LastSolvedAt';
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
    sketchName: {
      displayName: 'SketchName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    solverIterations: {
      displayName: 'SolverIterations';
      multiplicity: false;
      nullable: true;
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
   * Invokes the kami-engine-cad solver to converge the dimensionally-constrained sketch.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly constraintCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSolved: ActionParam.PrimitiveType<'boolean'>;

    readonly lastSolvedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sketchName: ActionParam.PrimitiveType<'string'>;

    readonly solverIterations?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Invokes the kami-engine-cad solver to converge the dimensionally-constrained sketch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: solveDimensionalSketch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<solveDimensionalSketch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Invokes the kami-engine-cad solver to converge the dimensionally-constrained sketch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"integer">} constraintCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isSolved
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSolvedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sketchName
 * @param {ActionParam.PrimitiveType<"integer">} [solverIterations]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface solveDimensionalSketch extends ActionDefinition<solveDimensionalSketch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'solveDimensionalSketch';
    description: 'Invokes the kami-engine-cad solver to converge the dimensionally-constrained sketch.';
    displayName: 'Solve Dimensional Sketch';
    modifiedEntities: {
      DimensionalSketch: {
        created: true;
        modified: false;
      };
    };
    parameters: solveDimensionalSketch.ParamsDefinition;
    rid: 'ri.action.solve-dimensional-sketch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'solve-dimensional-sketch';

    signatures: solveDimensionalSketch.Signatures;
  };
  apiName: 'solveDimensionalSketch';
  type: 'action';
  unsanitizedApiName: 'solve-dimensional-sketch';
  osdkMetadata: typeof $osdkMetadata;
}

export const solveDimensionalSketch: solveDimensionalSketch = {
  apiName: 'solveDimensionalSketch',
  type: 'action',
  unsanitizedApiName: 'solve-dimensional-sketch',
  osdkMetadata: $osdkMetadata,
};
