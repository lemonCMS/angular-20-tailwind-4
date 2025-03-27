# Tailwind hot reload issue

When `@reference '#theme.css';` is used in a scss file.

Then the hot reload is broken for stylesheet is broken and does not update the screen.

```shell
npm install --force 
npm run start

```

Open the file `libs/common-ui/theme/src/lib/components/_interactive-list.scss`


try to change the `background` color, then nothing is updated in the browser.

remove the `@reference '#theme.css';`, then the style will be updated.

To use `@apply`, then we need to  restart the application to see any changes.

