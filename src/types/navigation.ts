export type AppRoute =
  | '/'
  | '/about-doctor'
  | '/services'
  | '/book-appointment'
  | '/contact'
  | '/privacy-policy';

export interface NavigateOptions {
  preselectedService?: string;
  hash?: string;
}
