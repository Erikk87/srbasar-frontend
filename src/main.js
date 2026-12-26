import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import { linksLaden } from "./config/links.js";

// Styles
// Tokens und Seitenkopf: Kopie aus nbbv-webservices shared/ (scripts/design-sync.sh), Anpassungen in brand-nbbv.css
import "./styles/nbbv/nbbv.css";
import "./styles/nbbv/header.css";
import "./styles/brand-nbbv.css";

// Font Awesome
import { library } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { fas } from "@fortawesome/free-solid-svg-icons";

library.add(fas);

const app = createApp(App);

app.component("font-awesome-icon", FontAwesomeIcon);

app.use(router);

app.mount("#app");

// Zentrale Links nachladen, bis dahin gelten die Ersatzadressen
linksLaden();
