export declare const CHECKOUT_URLS: {
  readonly primary: string;
  readonly hwidSpoofer: string;
  readonly skinChanger: string;
  readonly cloudDma: string;
};
export declare const CHECKOUT_ROUTES: {
  readonly primary: string;
  readonly hwidSpoofer: string;
  readonly skinChanger: string;
  readonly cloudDma: string;
};
export declare const SUPPORT_TICKET_URL: string;
export declare const SUPPORT_ROUTE: string;
export declare const CHECKOUT_PATH_REDIRECTS: ReadonlyMap<string, string>;
export declare function resolveCheckoutPathRedirect(pathname: string): string | null;
export declare function checkoutDestination(target: string, search: string, lifetimeOnly?: boolean): string;
