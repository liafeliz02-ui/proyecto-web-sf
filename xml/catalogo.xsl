<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
    xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

  <xsl:output method="html" encoding="UTF-8" indent="yes"/>

  <xsl:template match="/catalogo">

    <!-- TARJETAS DE PRODUCTOS -->
    <div class="productos">
      <xsl:for-each select="cartera">
        <article class="producto">
          <img src="{imagen}" alt="{nombre}" loading="lazy"
               onerror="this.style.visibility='hidden'"/>
          <div class="producto-info">
            <xsl:if test="@destacada='si'">
              <span class="etiqueta">Destacada</span>
            </xsl:if>
            <span class="categoria"><xsl:value-of select="categoria"/></span>
            <h3><xsl:value-of select="nombre"/></h3>
            <p><xsl:value-of select="descripcion"/></p>
            <span class="precio">
              <xsl:value-of select="precio/@moneda"/>
              <xsl:text> </xsl:text>
              <xsl:value-of select="format-number(precio, '#,##0')"/>
            </span>
          </div>
        </article>
      </xsl:for-each>
    </div>

    <!-- TABLA ACCESIBLE -->
    <div class="tabla-wrap">
      <table>
        <caption>Resumen de carteras: color, material, precio y disponibilidad</caption>
        <thead>
          <tr>
            <th scope="col">Producto</th>
            <th scope="col">Color</th>
            <th scope="col">Material</th>
            <th scope="col">Precio</th>
            <th scope="col">Stock</th>
          </tr>
        </thead>
        <tbody>
          <xsl:for-each select="cartera">
            <tr>
              <th scope="row"><xsl:value-of select="nombre"/></th>
              <td><xsl:value-of select="color"/></td>
              <td><xsl:value-of select="material"/></td>
              <td>
                <xsl:value-of select="precio/@moneda"/>
                <xsl:text> </xsl:text>
                <xsl:value-of select="format-number(precio, '#,##0')"/>
              </td>
              <td><xsl:value-of select="stock"/></td>
            </tr>
          </xsl:for-each>
        </tbody>
      </table>
    </div>

  </xsl:template>
</xsl:stylesheet>