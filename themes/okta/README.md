# Okta

URLs: `https://*.okta.com/app/UserHome*`, `https://*.okta.com/enduser/*`, `https://*.okta.com/app/*/*/sso/saml*`, `https://*.okta.com/login/token/redirect`, and `https://*.okta.com/oauth2/v1/authorize` (including query strings).

![Okta dashboard with the Iceberg theme](screenshot.png)

The CSS also themes the brief SAML signing-in screen, including its loading indicator. No companion script is needed for that screen.

The companion script themes Okta's sidebar, header, and app settings drawer (opened from an app's three-dot menu) inside open shadow roots, which Stylus cannot reach directly. Search and account controls blend into the page background. App logos retain their colors, with a light silver backing for contrast.

The CSS and userscript match Okta tenants automatically; no tenant hostname needs to be configured or published.

See the [installation instructions](../../README.md#install) to install the CSS and userscript.
