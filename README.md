# VERTA — landing de cosmética masculina en Shopify

Tema de Shopify con once secciones propias para una tienda de cuidado facial
masculino. **VERTA es una marca ficticia**: este proyecto existe como muestra de
trabajo, no hay negocio detrás, y los testimonios y las imágenes de resultados
están etiquetados como ilustrativos dentro de la propia página.

Hecho por [Alejandra Ramos](https://alejandra-ramos.vercel.app).

---

## Qué hay aquí

El tema parte de **Dawn**, el tema base de Shopify. Lo que se ha construido
encima es esto:

| Archivo | Qué es |
|---|---|
| `sections/verta-hero.liquid` | Portada con precio y botón de compra reales |
| `sections/verta-confianza.liquid` | Franja de garantías bajo la portada |
| `sections/verta-problema.liquid` | Dos columnas: la objeción y la respuesta |
| `sections/verta-pasos.liquid` | La rutina, con un tercer paso destacado como extra |
| `sections/verta-activos.liquid` | Ingredientes, exclusiones y foto de ambiente |
| `sections/verta-resultados.liquid` | Antes/después con aviso legal obligatorio |
| `sections/verta-test.liquid` | Recomendador de producto en tres preguntas |
| `sections/verta-productos.liquid` | Catálogo con activos, concentraciones y carrito directo |
| `sections/verta-resenas.liquid` | Testimonios con aviso de proyecto conceptual |
| `sections/verta-faq.liquid` | Objeciones plegables + datos estructurados |
| `sections/verta-cta.liquid` | Cierre repitiendo la oferta principal |
| `assets/seccion-verta.css` | Estilos de todas las secciones |
| `assets/verta-marca.css` | Logotipo tipográfico, cabecera y pie |
| `assets/verta-test.js` | Componente del test (~80 líneas, sin librerías) |

Las **once secciones son editables desde el panel de Shopify**: titulares,
textos, imágenes, colores y espaciados salen de `{% schema %}`, con bloques
reordenables y `presets` para poder insertarlas en cualquier plantilla. Nada
obliga a volver al código para cambiar una campaña.

## Decisiones que sostienen el proyecto

**Ningún precio está escrito a mano.** Todos salen del catálogo con
`{{ variante.price | money }}`, y la disponibilidad de
`variante.available`. Si un producto se agota, el botón se desactiva solo. El
precio tachado únicamente aparece cuando Shopify tiene un `compare_at_price`
mayor que el precio actual: no hay forma de anunciar un descuento inexistente.

**Los colores no están en el CSS.** Se leen de los esquemas del tema
(`rgb(var(--color-button))`), así que cambiar el acento de la marca es cambiar
un ajuste, no buscar y reemplazar en la hoja de estilos.

**Ninguna sección depende de un nombre de archivo.** Las imágenes se resuelven
en cascada: la que suba quien lleve la tienda, si no la del producto enganchado,
y si no la que viene con el tema. Una sección recién instalada nunca se ve rota.

**JavaScript solo donde aporta.** El test de piel es un Web Component nativo.
Los cuatro resultados se pintan desde Liquid y llegan ocultos al navegador; el
JavaScript únicamente enseña el que corresponde, así que el precio y el botón de
compra del resultado son los de Shopify. El elemento llega con `hidden` puesto y
solo se muestra si el script se ejecuta: si falla, no aparece un formulario
muerto. Las objeciones usan `<details>` nativo, sin JavaScript.

**Accesibilidad y SEO como parte del trabajo, no como repaso final.** Preguntas
del test en `fieldset`/`legend` con radios, resultado en una región `aria-live`
que recibe el foco al aparecer, etiqueta completa clicable para no fallar el
objetivo en móvil, `prefers-reduced-motion` respetado, texto alternativo escrito
a mano en las fotos de ambiente y `FAQPage` en JSON-LD generado con el filtro
`json` para que no lo rompa una comilla.

**Avisos legales editables, no texto fijo.** La sección de resultados y la de
reseñas llevan su aviso como ajuste del panel, para que se adapte a lo que exija
la normativa de cada país.

**Las promesas se ajustan a lo que la ley permite.** La política de devolución
que aparece en la página son 14 días con el producto sin abrir: es el plazo de
desistimiento de la venta a distancia en España, y la cosmética desprecintada
está excluida por higiene. Prometer «devuélvelo aunque esté empezado» convierte
mejor sobre el papel, pero es una promesa que la tienda no podría sostener.

**Las listas se parten por líneas, no por comas.** En español la coma es el
separador decimal: un activo escrito como «Retinol 0,3 %» se rompería en dos.

## La pantalla de contraseña

`templates/password.json` usa una sección propia (`verta-password.liquid`) en
lugar del banner de suscripción por correo que trae Dawn: pedirle el email a
alguien para avisarle del lanzamiento de una marca que no existe no tiene
sentido, y esa pantalla es la primera impresión de la tienda.

**No se llega a ver en esta tienda.** Las tiendas de desarrollo de Shopify
sirven su propia pantalla de contraseña desde la plataforma, por encima de la
del tema, y no se puede desactivar hasta que la tienda tiene un plan de pago.
La sección está escrita para cualquier tienda real en modo prelanzamiento.

## Ponerlo en marcha

```bash
shopify theme dev --store TU-TIENDA.myshopify.com
```

La plantilla de inicio (`templates/index.json`) espera cinco productos:
limpiador, crema, sérum, tónico aftershave y un pack. Sin ellos las secciones no
fallan — muestran un aviso pidiendo que se elija producto en los ajustes.

## Lo que viene de Dawn

Todo lo demás: carrito, ficha de producto, buscador, cuenta de cliente,
`base.css` y el resto de secciones del tema. Dawn es
[software de código disponible de Shopify](https://github.com/Shopify/dawn),
bajo la licencia que consta en [LICENSE.md](LICENSE.md).
