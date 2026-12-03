import { collection, config, fields } from '@keystatic/core';
import createSlug from './src/lib/createSlug';

export default config({
  storage: import.meta.env.DEV && import.meta.env.PUBLIC_KEYSTATIC_STORAGE !== 'github'
    ? { kind: 'local' }
    : { kind: 'github', repo: 'alissonsv/alissonsv.com' },
  ui: { brand: { name: 'Alisson Vargas · Blog' } },
  collections: {
    blog: collection({
      label: 'Posts',
      slugField: 'title',
      path: 'src/content/blog/*',
      format: { contentField: 'body' },
      columns: ['title', 'date', 'draft'],
      schema: {
        title: fields.slug({
          name: { label: 'Título', validation: { isRequired: true } },
          slug: {
            label: 'Identificador do arquivo',
            generate: (title) => {
              const slug = createSlug(title);
              if (!slug) return '';
              const date = new Intl.DateTimeFormat('en-CA', {
                timeZone: 'America/Sao_Paulo',
                year: 'numeric', month: '2-digit', day: '2-digit',
              }).format(new Date());
              return `${date}-${slug}`;
            },
            description: 'Gerado como AAAA-MM-DD-titulo com a data da criação em São Paulo. Não acompanha o campo Data. Preserve em posts existentes; Regenerate usa a data de hoje. A URL pública é calculada pelo título.',
          },
        }),
        description: fields.text({ label: 'Descrição', multiline: true, validation: { isRequired: true } }),
        date: fields.date({ label: 'Data', validation: { isRequired: true } }),
        draft: fields.checkbox({ label: 'Rascunho', defaultValue: true, description: 'Desmarque e salve para publicar no próximo deploy. Rascunhos ficam visíveis no GitHub público.' }),
        body: fields.mdx({
          label: 'Texto',
          options: {
            image: { directory: 'src/images', publicPath: '../../images/' },
          },
        }),
      },
    }),
  },
});
