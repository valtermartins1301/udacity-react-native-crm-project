export type RootStackParamList = {
  Welcome: undefined;
  RegionList: undefined;
  CustomersByRegion: { region: string };
  CustomerDetail: { customerId: string };
  NewCustomer: undefined;
  EditCustomer: { customerId: string };
};
