# Iceberg themes

[Iceberg](https://github.com/cocopon/iceberg.vim) dark themes for websites: deep blue-gray backgrounds, cool silver text, and muted blue accents.

Each website has its own folder under `themes/`. Themes use [Stylus](https://add0n.com/stylus.html); sites with a shadow DOM may also need a companion userscript.

## Themes

| Website                                                                         | Stylus theme                          | Companion userscript                                                    | README                                   |
|---------------------------------------------------------------------------------|---------------------------------------|-------------------------------------------------------------------------|------------------------------------------|
| [AWS login](GALLERY.md#aws-login)                                               | [CSS](themes/aws-login/theme.css)     | —                                                                       | [README](themes/aws-login/README.md)     |
| [Hacker News](GALLERY.md#hacker-news)                                           | [CSS](themes/hacker-news/theme.css)   | —                                                                       | [README](themes/hacker-news/README.md)   |
| [martinfowler.com](GALLERY.md#martinfowlercom)                                  | [CSS](themes/martinfowler/theme.css)  | —                                                                       | [README](themes/martinfowler/README.md)  |
| [Okta dashboard and SAML loading](GALLERY.md#okta)                              | [CSS](themes/okta/theme.css)          | [Sidebar, header, and drawer](themes/okta/okta-iceberg-sidebar.user.js) | [README](themes/okta/README.md)          |
| [Palo Alto Networks GlobalProtect](GALLERY.md#palo-alto-networks-globalprotect) | [CSS](themes/globalprotect/theme.css) | —                                                                       | [README](themes/globalprotect/README.md) |

See the [screenshot gallery](GALLERY.md) for previews.

## Install

### CSS → Stylus

1. Install Stylus in your browser.
2. Open the website's `theme.css` file from this repository and copy its contents.
3. Create a new style in Stylus, paste the CSS, and save. The file includes its URL scope.

### JavaScript → Violentmonkey

For a theme with a companion `.user.js` file:

1. Install [Violentmonkey](https://violentmonkey.github.io/get-it/) or [Tampermonkey](https://www.tampermonkey.net/).
2. Choose **Create a new script** in that extension.
3. Replace the sample code with the contents of the `.user.js` file and save.
4. Keep the Stylus theme enabled and reload the website.

**Paste `theme.css` into Stylus and `.user.js` into your userscript manager.**

To update, replace the code in the corresponding extension with the latest file, save, and reload the website.

## Add a website

Create `themes/<website>/theme.css`, a README, and a screenshot. Add a companion `.user.js` only when CSS cannot reach the relevant elements, and add the theme to the table above and the screenshot gallery.

- Scope each file to the website and paths it supports.
- Use the existing Okta theme's palette as a starting point.
- Keep text readable, keyboard focus visible, and error states distinct.
- Check the theme on the actual website, including menus and hover states.
- Bump `@version` when changing a theme or script.

## Checks

With Node.js, [prek](https://prek.j178.dev/), and [just](https://just.systems/) installed, run:

```sh
just check
```

Run `prek install` to also check staged files before each commit. The checks cover file hygiene, YAML, CSS, and JavaScript syntax. Visual checks happen in the browser.
