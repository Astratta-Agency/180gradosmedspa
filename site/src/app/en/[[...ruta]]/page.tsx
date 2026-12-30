import { crearPagina } from "@/lib/pagina";

const p = crearPagina("en");

export const dynamicParams = false;
export const generateStaticParams = p.parametros;
export const generateMetadata = p.metadatos;
export default p.Pagina;
