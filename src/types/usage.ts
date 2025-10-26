interface ContactUsage {
  current: number;
  limit: number;
  percentUsed: number;
}

interface EmailSends {
  remaining: number;
  limit: number;
  resetDate: string;
  percentUsed: number;
}

export interface Usage {
  contacts: ContactUsage;
  emailSends: EmailSends;
}
