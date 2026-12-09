export default interface SharedSpaceRole {
  uuid: string;
  name: string;
  enabled?: boolean;
  sharedSpaceType: 'WORK_SPACE' | 'WORK_GROUP';
}
