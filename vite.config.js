import { readFileSync } from 'node:fs'
import { viteSingleFile } from 'vite-plugin-singlefile'

const credits = ['three', '@fontsource/lilita-one', '@fontsource/nunito-sans']
  .map((pkg) => pkg + '\n' + readFileSync('node_modules/' + pkg + '/LICENSE', 'utf8'))
  .join('\n\n')

export default {
  publicDir: false,
  plugins: [
    viteSingleFile(),
    {
      name: 'credits',
      apply: 'build',
      transformIndexHtml: (html) =>
        html.replace('</body>', '<template id="credits">' + credits + '</template></body>'),
    },
  ],
}
