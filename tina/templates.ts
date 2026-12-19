import type { TinaField } from "tinacms";
export function archetypeFields() {
  return [
    {
      type: 'string',
      name: 'subtitle',
      label: 'subtitle',
      description: 'Optional subtitle that shows below the title',
    },
    {
      type: "string",
      name: "description",
      label: "description",
      description: "Search and share preview text. Blank -> start of the post",
    },
    {
      type: "boolean",
      name: "draft",
      label: "draft",
    },
    {
      type: "datetime",
      name: "date",
      label: "date",
      required: true,
    },
    {
      type: 'string',
      name: 'tags',
      label: 'tags',
      list: true,
      ui: {
        component: 'tags',
      },
    },
    {
      type: "boolean",
      name: "comments",
      label: "comments",
    },
    {
      type: "string",
      name: "image",
      label: "image",
      description: "Share preview image, e.g. /images/projects/example.png. Blank -> site logo",
    },
    {
      type: "rich-text",
      name: "body",
      label: "body",
      description: "This is the markdown body",
      isBody: true,
    },
    /*{
      type: "string",
      name: "category",
      label: "category",
    },*/
    {
      type: "string",
      name: "custom_js",
      label: "custom_js",
      list: true,
    },
    {
      type: "boolean",
      name: "mathjax",
      label: "mathjax",
    },
  ] as TinaField[];
}
