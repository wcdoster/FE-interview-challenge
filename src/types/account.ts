interface NextTier {
  name: string;
  contactLimit: number;
  emailSendLimit: number;
}

export interface Account {
  planName: string;
  planTier: string;
  upgradeable: boolean;
  nextTier: NextTier;
}
