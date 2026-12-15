import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateInvoiceFromMetering {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currency: {
      displayName: 'Currency';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    invoiceNumber: {
      displayName: 'InvoiceNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    paid: {
      displayName: 'Paid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    totalAmount: {
      displayName: 'TotalAmount';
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
   * Computes totalAmount by multiplying metering measurements by the plan unitPrice and issues a new invoice.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currency: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invoiceNumber: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly paid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly totalAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Computes totalAmount by multiplying metering measurements by the plan unitPrice and issues a new invoice.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateInvoiceFromMetering.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateInvoiceFromMetering.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Computes totalAmount by multiplying metering measurements by the plan unitPrice and issues a new invoice.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currency
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} invoiceNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [paid]
 * @param {ActionParam.PrimitiveType<"double">} totalAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateInvoiceFromMetering extends ActionDefinition<generateInvoiceFromMetering.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateInvoiceFromMetering';
    description: 'Computes totalAmount by multiplying metering measurements by the plan unitPrice and issues a new invoice.';
    displayName: 'Generate Invoice from Metering';
    modifiedEntities: {
      InvoiceDocument: {
        created: true;
        modified: false;
      };
    };
    parameters: generateInvoiceFromMetering.ParamsDefinition;
    rid: 'ri.action.generate-invoice-from-metering';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-invoice-from-metering';

    signatures: generateInvoiceFromMetering.Signatures;
  };
  apiName: 'generateInvoiceFromMetering';
  type: 'action';
  unsanitizedApiName: 'generate-invoice-from-metering';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateInvoiceFromMetering: generateInvoiceFromMetering = {
  apiName: 'generateInvoiceFromMetering',
  type: 'action',
  unsanitizedApiName: 'generate-invoice-from-metering',
  osdkMetadata: $osdkMetadata,
};
