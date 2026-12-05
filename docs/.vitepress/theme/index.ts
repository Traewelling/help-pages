import { h } from "vue";
import type { Theme } from "vitepress";
import DefaultTheme from "vitepress/theme";
import SiteFooter from "./components/SiteFooter.vue";
import Postcard from "./components/Postcard.vue";
import "./custom.css";

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      "layout-bottom": () => h(SiteFooter),
    });
  },
  enhanceApp({ app }) {
    app.component("Postcard", Postcard);
  },
} satisfies Theme;
