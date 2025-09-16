
export enum AppStep {
  BRAND_INFO = 1,
  PAYMENT = 2,
  STYLE = 3,
  RESULT = 4,
}

export interface StyleGuide {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
    accent: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
  design: string[];
}

export interface FormData {
  brandName: string;
  productCategory: string;
  pgProvider: string;
  pgInfo: string;
  referenceUrl: string;
  styleGuide: StyleGuide | null;
}
