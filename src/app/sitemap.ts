import { posts } from "./blog/posts";

export default function sitemap() {
  return [
    "/", "/blog", ...posts.map(({ slug }) => "/blog/" + slug),
    "/software", "/contacto", "/servicios", "/servicios/constitucion",
    "/servicios/contabilidad", "/servicios/declaraciones",
    "/servicios/herramientas-contables", "/servicios/planillas",
    "/servicios/sire", "/servicios/tributaria", "/calculadoras",
    "/calculadoras/calculadora-igv", "/calculadoras/quinta-categoria",
    "/calculadoras/cts", "/gratificaciones", "/cts",
  ].map(path => ({ url: "https://kontapp.pe" + path }));
}
