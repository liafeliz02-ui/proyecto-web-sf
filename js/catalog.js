// Carga datos.xml y catalogo.xsl, los combina y muestra el resultado en catalog.html
async function cargarCatalogo() {
  const contenedor = document.getElementById("catalogo");
  if (!contenedor) return;

  try {
    const [respXml, respXsl] = await Promise.all([
      fetch("xml/datos.xml"),
      fetch("xml/catalogo.xsl")
    ]);

    if (!respXml.ok || !respXsl.ok) {
      throw new Error("No se encontraron los archivos XML/XSL");
    }

    const parser = new DOMParser();
    const xml = parser.parseFromString(await respXml.text(), "application/xml");
    const xsl = parser.parseFromString(await respXsl.text(), "application/xml");

    if (xml.querySelector("parsererror") || xsl.querySelector("parsererror")) {
      throw new Error("Error de sintaxis en el XML o el XSLT");
    }

    const procesador = new XSLTProcessor();
    procesador.importStylesheet(xsl);
    const resultado = procesador.transformToFragment(xml, document);

    contenedor.innerHTML = "";
    contenedor.appendChild(resultado);
  } catch (error) {
    contenedor.innerHTML =
      "<p class='error'>No se pudo cargar el catálogo. Abre el sitio con Live Server.</p>";
    console.error(error);
  }
}

cargarCatalogo();
