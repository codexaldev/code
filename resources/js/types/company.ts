export interface EncodedEmailParts {
    local: string;
    domain: string;
}

export interface CompanyContact {
    whatsapp: string | null;
    whatsappMessage: string;
    emailParts: EncodedEmailParts | null;
}

export interface CompanySocialLinks {
    instagram: string | null;
    facebook: string | null;
    linkedin: string | null;
    googleBusiness: string | null;
}

export interface CompanyLegal {
    name: string | null;
    taxId: string | null;
    address: string | null;
    country: string;
    complaintsBookUrl: string | null;
    version: string;
    updatedAt: string;
}

export interface PublicCompanyConfig {
    contact: CompanyContact;
    social: CompanySocialLinks;
    legal: CompanyLegal;
    analyticsId: string | null;
}

export interface CookieRuntimeMetadata {
    sessionCookieName: string;
    sessionLifetimeMinutes: number;
    sessionSameSite: string;
}

export type ConsentMethod = 'banner_accept' | 'banner_reject' | 'settings';

export interface ConsentRecord {
    version: string;
    timestamp: string;
    choices: {
        necessary: true;
        analytics: boolean;
    };
    method: ConsentMethod;
}

export interface NavigationItem {
    id: string;
    href: string;
    label: string;
}

export type PrimaryCtaResolution =
    | {
          channel: 'whatsapp';
          href: string;
      }
    | {
          channel: 'email';
          emailParts: EncodedEmailParts;
          subject: string;
      }
    | {
          channel: 'none';
      };
