import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SurveyOperation } from './SurveyOperation.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ProgrammeHousehold {
  export type PropertyKeys =
    | 'consentObtained'
    | 'createdAt'
    | 'egressPermitted'
    | 'enrolledAt'
    | 'executionMode'
    | 'governanceStatus'
    | 'householdId'
    | 'memberCount'
    | 'regionCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditEntries: AuditLedgerEntry.ObjectSet;
    readonly operations: SurveyOperation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConsentObtained'
     */
    readonly consentObtained: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnrolledAt'
     */
    readonly enrolledAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HouseholdId'
     */
    readonly householdId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MemberCount'
     */
    readonly memberCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegionCode'
     */
    readonly regionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProgrammeHousehold, ProgrammeHousehold.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProgrammeHousehold.Props = keyof ProgrammeHousehold.Props,
  > = $Osdk.Instance<ProgrammeHousehold, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProgrammeHousehold.Props = keyof ProgrammeHousehold.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProgrammeHousehold extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProgrammeHousehold';
  primaryKeyApiName: 'householdId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProgrammeHousehold.ObjectSet;
    props: ProgrammeHousehold.Props;
    linksType: ProgrammeHousehold.Links;
    strictProps: ProgrammeHousehold.StrictProps;
    requiredProps: 'householdId';
    apiName: 'ProgrammeHousehold';
    description: 'A household enrolled in the time-use survey programme, representing the unit of observation for unpaid domestic and care work.';
    displayName: 'Survey Household';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      auditEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      operations: $ObjectMetadata.Link<SurveyOperation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'householdId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConsentObtained'
       */
      consentObtained: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnrolledAt'
       */
      enrolledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HouseholdId'
       */
      householdId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberCount'
       */
      memberCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegionCode'
       */
      regionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ProgrammeHousehold';
    status: 'ACTIVE';
    titleProperty: 'householdId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProgrammeHousehold = {
  type: 'object',
  apiName: 'ProgrammeHousehold',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'householdId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProgrammeHousehold',
  },
} satisfies ProgrammeHousehold & { internalDoNotUseMetadata: { rid: string } } as ProgrammeHousehold;
