import SharedSpace, { SHARED_SPACE_TYPE } from './SharedSpace';
import SharedSpaceAccount from './SharedSpaceAccount';
import SharedSpaceRole from './SharedSpaceRole';
import { SORT_ORDER } from '@/core/types/Sort';
import Filters from '@/core/types/Filters';

export interface SharedSpaceMemberNode {
  uuid?: string;
  name?: string;
  sharedSpaceType?: SHARED_SPACE_TYPE;
}
export type SharedSpaceMemberRole = Pick<SharedSpaceRole, 'name' | 'uuid'>;

export interface SharedSpaceMember {
  uuid: string;
  sharedSpaceType: SHARED_SPACE_TYPE;
  node: Partial<SharedSpace>;
  nestedRole?: SharedSpaceMemberRole;
  role: SharedSpaceMemberRole;
  account: SharedSpaceAccount;
  creationDate?: number;
  modificationDate?: number;
}

export interface SharedSpaceMembersListParameter {
  pattern?: string;
  roles?: string;
  accountUuid?: string;
  page?: number;
  size?: number;
  sortOrder?: SORT_ORDER;
  sortField?: string;
}

export interface MemberListFilters extends Filters {
  pattern?: string;
  type?: string;
  role?: string;
  accountUuid?: string;
}

export const EMPTY_SHARED_SPACE_MEMBER: SharedSpaceMember = {
  uuid: '',
  sharedSpaceType: SHARED_SPACE_TYPE.WORKGROUP,
  node: {},
  role: {
    name: '',
    uuid: '',
  },
  account: {
    firstName: '',
    lastName: '',
    mail: '',
    uuid: '',
  },
};
