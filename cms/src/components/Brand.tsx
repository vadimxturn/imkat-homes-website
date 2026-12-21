// The IMKAT logo on the login screen (admin.components.graphics.Logo) and at the top of the menu (Icon).
// The logo is white, so it sits on the site's dark colour.

export const Logo = () => (
  <span className="imk-logo">
    <img src="/logo.svg" alt="IMKAT" width={124} height={44} />
    <span>Website editor</span>
  </span>
);

export const Icon = () => (
  <span className="imk-logo imk-logo--small">
    <img src="/logo.svg" alt="IMKAT" width={62} height={22} />
  </span>
);

/** Above the login form (admin.components.beforeLogin) */
export const LoginHelp = () => <p className="imk-login-help">Log in with your email to change the texts, photos and events of your website.</p>;
