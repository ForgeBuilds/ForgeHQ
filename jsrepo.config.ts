import { defineConfig } from "jsrepo";
import { js } from "jsrepo/langs";

export default defineConfig({
  registries: ["https://reactbits.dev/r"],
  languages: [js()],
  paths: {
    component: 'src/component',
  },
});
