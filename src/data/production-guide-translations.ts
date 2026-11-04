import type { LocalizedBlogCopy, PostTranslationLocale } from "./posts";

const toySafety = "https://www.cpsc.gov/Business--Manufacturing/Business-Education/Toy-Safety";
const trackingLabels = "https://www.cpsc.gov/Business--Manufacturing/Business-Education/tracking-label";
const barcodeQuality = "https://support.gs1.org/support/solutions/articles/43000734141-what-should-i-check-to-ensure-good-quality-barcodes-";

type ProductionGuideSlug =
  | "custom-plush-artwork-checklist"
  | "plush-sample-approval-checklist"
  | "plush-toy-packaging-label-checklist"
  | "plush-reorder-consistency-checklist";

export const productionGuideTranslations = {
  "custom-plush-artwork-checklist": {
    es: {
      title: "Lista de diseño para peluches: prepara un brief listo para muestreo",
      excerpt: "Convierte la ilustración de un personaje en un brief útil para fábrica con vistas de referencia, puntos de medición, mapa de materiales y control de versiones.",
      takeaway: "Un brief listo para muestreo explica la forma, las medidas terminadas, las zonas de material y los detalles que no deben cambiar. Presenta vistas coherentes, marca lo que aún no está decidido e identifica la versión vigente. No necesitas resolver la ingeniería del patrón, pero sí separar los requisitos creativos de los puntos abiertos a recomendación técnica.",
      content: `
<h2 id="reference-views">¿Qué vistas del diseño necesita una fábrica de peluches?</h2>
<p>Empieza con vistas frontal, lateral y posterior del mismo personaje y en la misma pose. Una ilustración frontal pulida puede ocultar decisiones importantes: cuánto sobresale la cabeza, dónde se une la cola, cómo cierra el vestuario o si una marca continúa alrededor del cuerpo. Añade acercamientos del rostro y de cualquier detalle pequeño que defina la identidad del personaje.</p>
<p>Si solo tienes un dibujo, envíalo, pero registra las vistas faltantes como trabajo de desarrollo. Aclara quién propondrá esas vistas y quién las aprobará antes del muestreo. No mezcles imágenes de referencia sin explicar qué aporta cada una; la fábrica no debería elegir entre orejas, proporciones o expresiones contradictorias. Marca cada imagen como requisito exacto, referencia de estilo u opción por explorar.</p>

<h2 id="measurement-points">¿Cómo se deben especificar las medidas y proporciones finales?</h2>
<p>Indica la pose prevista y marca en el dibujo los extremos de cada medición. “Peluche de 25 cm” es ambiguo si una persona incluye las orejas y otra mide hasta la parte superior de la cabeza. Para un personaje sentado, separa altura sentado, ancho y profundidad del cuerpo. En un producto colgante, distingue el cuerpo de peluche del lazo o accesorio.</p>
<p>Identifica las proporciones que definen el diseño, como la relación entre cabeza y cuerpo o la distancia entre los ojos. Pide a la fábrica que proponga tolerancias viables y un método de medición repetible; no existe una tolerancia universal para todos los tejidos y formas. Registra qué medidas son obligatorias y cuáles pueden ajustarse después de revisar la construcción.</p>

<h2 id="material-map">¿Qué debe incluir el mapa de materiales y detalles?</h2>
<div class="overflow-x-auto"><table><thead><tr><th scope="col">Zona</th><th scope="col">Información que debes enviar</th></tr></thead><tbody>
<tr><th scope="row">Cuerpo y paneles de contraste</th><td>Códigos de zona, referencias de color, dirección del pelo y tacto deseado; solicita opciones de tejido si aún no está definido.</td></tr>
<tr><th scope="row">Rostro y marcas pequeñas</th><td>Posición, forma y técnica prevista, como bordado o aplique; confirma el nivel de detalle viable.</td></tr>
<tr><th scope="row">Relleno y pose</th><td>Suavidad deseada y necesidad de mantenerse sentado sin apoyo; deja que la fábrica revise las opciones constructivas.</td></tr>
<tr><th scope="row">Accesorios</th><td>Tamaño, ubicación, unión fija o desmontable, materiales y forma de uso prevista.</td></tr>
<tr><th scope="row">Marca y empaque</th><td>Ubicación de etiqueta, concepto de hangtag, empaque unitario y responsable del arte final de impresión.</td></tr>
</tbody></table></div>
<p>Un color en pantalla sirve para comunicar, pero no equivale a una muestra física aprobada. Define la referencia material y las condiciones de revisión antes de aprobar el color. Si aceptas una tela estándar, indícalo; si una textura específica es esencial para el personaje, explica por qué antes de cotizar alternativas.</p>

<h2 id="design-priorities">¿Qué detalles deben conservarse y cuáles pueden cambiar?</h2>
<p>Separa los comentarios en rasgos críticos de identidad, requisitos funcionales y detalles negociables. La expresión de los ojos puede ser crítica, una pose estable puede ser funcional y la cantidad de piezas pequeñas del vestuario puede ser negociable. Así la fábrica puede simplificar la construcción sin cambiar silenciosamente al personaje.</p>
<p>Incluye el público, el uso y los mercados de venta previstos. Solicita una revisión de viabilidad de uniones, piezas pequeñas y funciones inusuales antes de aprobar una decisión decorativa. Ni una ilustración atractiva ni una edad indicada por el comprador demuestran seguridad. También identifica quién controla los derechos del personaje y la marca; entregar un dibujo no prueba que todos los permisos estén resueltos.</p>

<h2 id="brief-example">¿Cómo se ve una nota de entrega clara?</h2>
<p>El siguiente ejemplo ilustra la estructura; no es un pedido real ni una especificación aceptada:</p>
<ul><li><strong>Diseño:</strong> CHAR-01, arte revisión A, personaje sentado.</li><li><strong>Tamaño objetivo:</strong> 25 cm desde la superficie del asiento hasta la parte superior de la cabeza, sin incluir orejas; la fábrica debe proponer la tolerancia.</li><li><strong>Conservar:</strong> forma de los ojos y marca asimétrica del pecho mostrada en la vista frontal.</li><li><strong>Abierto a recomendación:</strong> tela del cuerpo, firmeza del relleno y construcción necesaria para sostener la pose.</li><li><strong>Pendiente:</strong> vista posterior, empaque final y revisión de etiquetado por mercado, con responsable y fecha de decisión.</li></ul>
<p>Lo desconocido debe seguir marcado como pendiente. No inventes un código de material, una conclusión de ensayo o una fecha de entrega para completar el formulario. Una lista breve de asuntos abiertos es más útil que una especificación extensa basada en supuestos.</p>

<h2 id="file-handoff">¿Cómo se entregan los archivos y sus revisiones?</h2>
<ol><li>Usa el mismo ID de diseño en el dibujo, la especificación, la solicitud de muestra y el registro de aprobación.</li><li>Pregunta qué formatos editables puede utilizar la fábrica y añade una versión visible con medidas y notas.</li><li>Nombra los archivos con ID y revisión, por ejemplo CHAR-01_front_rev-A.pdf; evita varias versiones llamadas “final”.</li><li>Mantén una lista de cambios y retira expresamente los archivos obsoletos. Centraliza las aprobaciones en un registro compartido.</li><li>Antes de empezar, confirma entregables de muestra, alcance de revisiones, cargos y responsable de aprobación.</li></ol>
<p>Usa la plantilla de RFQ existente para los datos comerciales y adjunta este brief de diseño. Cuando la fábrica devuelva preguntas, resuelve primero los rasgos críticos de identidad. Al recibir la muestra, compárala con el brief acordado, no con una nueva ilustración introducida a mitad del desarrollo.</p>`,
    },
    pt: {
      title: "Checklist de arte para pelúcias: prepare um briefing pronto para amostra",
      excerpt: "Transforme a ilustração do personagem em um briefing útil para a fábrica, com vistas de referência, pontos de medição, mapa de materiais e controle de versão.",
      takeaway: "Um briefing pronto para amostra explica formato, medidas finais, áreas de material e detalhes que não podem mudar. Envie vistas coerentes, marque o que ainda está em aberto e identifique a versão vigente. Você não precisa resolver a engenharia do molde, mas precisa separar requisitos criativos dos pontos em que aceita orientação técnica.",
      content: `
<h2 id="reference-views">Quais vistas do desenho uma fábrica de pelúcias precisa?</h2>
<p>Comece pelas vistas frontal, lateral e traseira do mesmo personagem na mesma pose. Uma ilustração frontal bem-acabada pode esconder decisões importantes: quanto a cabeça avança, onde a cauda é fixada, como a roupa fecha ou se uma marca continua ao redor do corpo. Inclua ampliações do rosto e de qualquer detalhe pequeno que seja essencial para reconhecer o personagem.</p>
<p>Se você tiver apenas um desenho, envie-o, mas registre as vistas ausentes como trabalho de desenvolvimento. Defina quem fará a proposta e quem aprovará essas vistas antes da amostragem. Não junte referências sem explicar o que cada imagem demonstra; a fábrica não deve escolher entre orelhas, proporções ou expressões conflitantes. Marque cada referência como requisito exato, inspiração de estilo ou opção a explorar.</p>

<h2 id="measurement-points">Como especificar medidas finais e proporções?</h2>
<p>Informe a pose planejada e marque no desenho os pontos inicial e final de cada medida. “Pelúcia de 25 cm” é ambíguo se uma pessoa inclui as orelhas e outra mede apenas até o topo da cabeça. Para um personagem sentado, separe altura sentado, largura e profundidade do corpo. Em um produto pendurado, diferencie o corpo de pelúcia da alça ou do acessório.</p>
<p>Identifique as proporções que definem o desenho, como a relação entre cabeça e corpo ou a distância entre os olhos. Peça à fábrica que proponha tolerâncias viáveis e um método de medição repetível; não existe uma tolerância universal para todos os tecidos e formatos. Registre quais medidas são fixas e quais podem mudar após a análise da construção.</p>

<h2 id="material-map">O que deve entrar no mapa de materiais e detalhes?</h2>
<div class="overflow-x-auto"><table><thead><tr><th scope="col">Área</th><th scope="col">Informação a enviar</th></tr></thead><tbody>
<tr><th scope="row">Corpo e painéis de contraste</th><td>Códigos de área, referências de cor, direção do pelo e toque desejado; peça opções de tecido se ainda não houver definição.</td></tr>
<tr><th scope="row">Rosto e marcas pequenas</th><td>Posição, formato e técnica prevista, como bordado ou aplique; confirme o nível de detalhe possível.</td></tr>
<tr><th scope="row">Enchimento e pose</th><td>Macio ou firme, necessidade de sentar sem apoio e opções de construção a serem avaliadas pela fábrica.</td></tr>
<tr><th scope="row">Acessórios</th><td>Tamanho, posição, fixação permanente ou removível, materiais e interação prevista.</td></tr>
<tr><th scope="row">Marca e embalagem</th><td>Posição da etiqueta, conceito de tag, embalagem unitária e responsável pela arte final de impressão.</td></tr>
</tbody></table></div>
<p>A cor na tela é uma referência de comunicação, não uma amostra física aprovada. Defina a referência de material e as condições de avaliação antes de aprovar a cor. Se um tecido padrão for aceitável, informe isso; se uma textura específica for essencial para o personagem, explique o motivo antes de cotar alternativas.</p>

<h2 id="design-priorities">Quais detalhes devem permanecer e quais podem mudar?</h2>
<p>Separe os comentários em características críticas de identidade, requisitos funcionais e detalhes negociáveis. A expressão dos olhos pode ser crítica, uma pose estável pode ser funcional e o número de peças pequenas da roupa pode ser negociável. Assim, a fábrica pode sugerir uma construção mais simples sem alterar silenciosamente o personagem.</p>
<p>Informe público, uso e mercados de venda. Solicite uma análise de viabilidade de fixações, peças pequenas e funções incomuns antes de aprovar uma escolha decorativa. Nem uma arte atraente nem a faixa etária indicada pelo comprador comprovam segurança. Defina também quem controla os direitos do personagem e da marca; enviar a arte não prova que todas as permissões foram obtidas.</p>

<h2 id="brief-example">Como é uma nota de entrega clara?</h2>
<p>O exemplo abaixo mostra a estrutura; não é um pedido real nem uma especificação aceita:</p>
<ul><li><strong>Design:</strong> CHAR-01, arte revisão A, personagem sentado.</li><li><strong>Tamanho-alvo:</strong> 25 cm da superfície do assento ao topo da cabeça, sem as orelhas; a fábrica deve propor a tolerância.</li><li><strong>Preservar:</strong> formato dos olhos e marca assimétrica no peito mostrada na vista frontal.</li><li><strong>Aberto a orientação:</strong> tecido do corpo, firmeza do enchimento e construção necessária para sustentar a pose.</li><li><strong>Pendente:</strong> vista traseira, embalagem final e revisão de rotulagem por mercado, com responsável e data de decisão.</li></ul>
<p>O que não foi decidido deve continuar marcado como pendente. Não invente código de material, conclusão de ensaio ou prazo de entrega apenas para preencher o formulário. Uma lista curta de questões abertas é mais útil do que uma especificação longa baseada em suposições.</p>

<h2 id="file-handoff">Como entregar os arquivos e controlar revisões?</h2>
<ol><li>Use o mesmo ID no desenho, na especificação, no pedido de amostra e no registro de aprovação.</li><li>Pergunte quais formatos editáveis a fábrica aceita e inclua uma versão visualizável com medidas e notas.</li><li>Nomeie os arquivos com ID e revisão, por exemplo CHAR-01_front_rev-A.pdf; evite várias versões chamadas “final”.</li><li>Mantenha uma lista de alterações e retire explicitamente os arquivos obsoletos. Centralize aprovações em um registro compartilhado.</li><li>Antes de começar, confirme entregáveis da amostra, escopo de revisões, cobranças e responsável pela aprovação.</li></ol>
<p>Use o modelo de RFQ existente para os dados comerciais e anexe este briefing de design. Quando a fábrica levantar dúvidas, resolva primeiro os itens críticos de identidade. Ao receber a amostra, compare-a com o briefing acordado, não com uma nova arte introduzida no meio do desenvolvimento.</p>`,
    },
  },
  "plush-sample-approval-checklist": {
    es: {
      title: "Cómo aprobar una muestra de peluche: checklist y registro de cambios",
      excerpt: "Revisa la muestra contra la especificación correcta, entrega comentarios accionables y registra qué fue aprobado. Separa apariencia, cumplimiento y liberación de envío.",
      takeaway: "Aprueba una muestra de peluche contra una especificación y revisión identificadas, no con una respuesta casual debajo de una foto. Revisa apariencia, medidas, materiales y empaque; registra lo pendiente y quién puede aprobar cada punto. La aprobación visual no sustituye los ensayos aplicables ni autoriza por sí sola el embarque.",
      content: `
<h2 id="review-reference">¿Qué debe estar listo antes de revisar la muestra?</h2>
<p>Reúne el ID del diseño, la especificación vigente, la revisión de muestra y la lista de desviaciones comunicada por la fábrica. Confirma si revisas una primera muestra de desarrollo, una revisión estética o una muestra que servirá como referencia de producción. Cada etapa responde preguntas distintas. Un prototipo con tela temporal no puede aprobar el material final mientras esa limitación siga abierta.</p>
<p>Coloca junto a la muestra el dibujo, el método de medición, las referencias de material y los requisitos de empaque. Designa a una persona para consolidar comentarios comerciales y de diseño, manteniendo las decisiones especializadas de cumplimiento con el responsable adecuado. Instrucciones contradictorias de varios compradores pueden crear una nueva versión que no satisfaga a nadie.</p>

<h2 id="physical-review">¿Cuándo bastan las fotos y cuándo se necesita una muestra física?</h2>
<p>Las fotos permiten detectar proporciones, marcas faltantes y problemas evidentes de posición antes de pagar un envío internacional. Pide vistas frontal, lateral y posterior con una pose consistente, acercamientos de detalles y fotos de medición donde se vean los extremos. Conserva las imágenes originales sin filtros. Un video puede mostrar cómo se comporta un producto sentado o colgante.</p>
<p>Las fotos no comprueban de forma fiable el tacto, la distribución del relleno ni la coincidencia física del color. Para esas decisiones, inspecciona la muestra real junto con las referencias acordadas y bajo condiciones consistentes. Registra si cada aprobación se basó en foto, video o revisión física. Si el tiempo impide revisar el objeto, documenta lo que sigue sin verificar en lugar de marcarlo como aprobado.</p>

<h2 id="sample-checklist">¿Qué debe revisar el comprador en una muestra de peluche?</h2>
<div class="overflow-x-auto"><table><thead><tr><th scope="col">Área</th><th scope="col">Pregunta y registro</th></tr></thead><tbody>
<tr><th scope="row">Identidad del personaje</th><td>¿Expresión, silueta, proporciones y marcas distintivas coinciden con el dibujo aprobado?</td></tr>
<tr><th scope="row">Medidas y pose</th><td>Mide con los puntos y postura acordados; registra valores reales frente a los límites aceptados.</td></tr>
<tr><th scope="row">Materiales y relleno</th><td>Compara tela, color, dirección del pelo, suavidad y distribución; identifica sustituciones temporales.</td></tr>
<tr><th scope="row">Acabado visible</th><td>Registra costuras abiertas, bordado desplazado, pelo atrapado o asimetría contra los criterios acordados.</td></tr>
<tr><th scope="row">Accesorios y etiquetas</th><td>Comprueba posición, construcción de la unión y versión del arte; deriva las dudas de seguridad a la evaluación adecuada.</td></tr>
<tr><th scope="row">Empaque</th><td>Revisa etiqueta, tag, bolsa o caja reales y si el empaque altera la forma presentada.</td></tr>
</tbody></table></div>
<p>Utiliza esto como hoja de revisión del comprador, no como método de laboratorio ni estándar completo de inspección. Acuerda tolerancias y criterios antes de ver la muestra. Si algo no puede evaluarse, márcalo pendiente e indica qué evidencia hace falta.</p>

<h2 id="revision-log">¿Cómo hacer que los comentarios de revisión sean accionables?</h2>
<p>Registra un problema por fila: ID, revisión de muestra, ubicación, observación, resultado solicitado, evidencia, responsable y estado. Adjunta una foto anotada para ubicar el punto, pero conserva también el original. Distingue un error contra la especificación vigente de una nueva preferencia de diseño, porque la segunda puede cambiar costo y calendario.</p>
<p>“Haz la cara más tierna” no ofrece una dirección verificable. Una nota ilustrativa más clara sería: “R-03, muestra B: los centros de los ojos parecen más separados que en el dibujo A; comparar los puntos marcados, proponer una corrección de posición y enviar una vista frontal antes de repetir la muestra”. Es un ejemplo de redacción, no un problema de un pedido real.</p>
<p>Pide a la fábrica que responda cada punto y señale conflictos. Determinen si basta una foto corregida, una muestra de componente o una nueva muestra completa. Confirma trabajo y cargos adicionales; no presupongas que todas las revisiones están incluidas ni que corregir un detalle deja intactas todas las demás dimensiones.</p>

<h2 id="approval-gates">¿Cuál es la diferencia entre aprobar la muestra y liberar la producción?</h2>
<p>Mantén decisiones separadas para apariencia creativa, materiales y construcción finales, arte de empaque, evidencia de cumplimiento aplicable y autorización comercial de producción. Aprobar la posición de un ojo no debe convertirse en permiso para imprimir todas las etiquetas o iniciar el pedido completo. Registra el alcance y las condiciones pendientes.</p>
<p>Para Estados Unidos, la <a href="${toySafety}">guía de seguridad de juguetes de la CPSC</a> explica que los requisitos dependen del producto y que los ensayos y la certificación tienen su propio alcance por edad. Una lista visual del comprador no es esa evaluación. El responsable de cumplimiento debe identificar los requisitos y evidencias aplicables al producto real; una muestra atractiva no es un certificado de seguridad.</p>

<h2 id="approval-record">¿Qué debe contener el registro escrito de aprobación?</h2>
<ul><li>ID de diseño, revisión de especificación, ID de muestra y fecha de decisión.</li><li>Qué se aprobó exactamente, método de revisión y nombre o función de quien aprobó.</li><li>Correcciones cerradas y puntos de bloqueo aún abiertos, cada uno con responsable.</li><li>Versiones de material, bordado, etiqueta y empaque incluidas en la aprobación.</li><li>Lugar de conservación de las muestras de referencia y proceso para cambios posteriores.</li></ul>
<p>Conserva la referencia aprobada sin usarla como muestra de manipulación ni para ensayos destructivos. Si se necesitan duplicados, acuerda cómo se compararán con el original. Utiliza el mismo registro durante la inspección del lote y en reposiciones, manteniendo la aceptación del lote y la liberación del embarque como decisiones separadas.</p>`,
    },
    pt: {
      title: "Como aprovar uma amostra de pelúcia: checklist e registro de revisões",
      excerpt: "Avalie a amostra contra a especificação correta, forneça comentários executáveis e registre o que foi aprovado. Separe aparência, conformidade e liberação do envio.",
      takeaway: "Aprove uma amostra de pelúcia com base em uma especificação e revisão identificadas, não em um comentário casual abaixo de uma foto. Avalie aparência, medidas, materiais e embalagem, registre pendências e indique quem pode aprovar cada item. A aprovação visual não substitui os ensaios aplicáveis nem autoriza o embarque por si só.",
      content: `
<h2 id="review-reference">O que deve estar pronto antes de avaliar a amostra?</h2>
<p>Reúna o ID do design, a especificação vigente, a revisão da amostra e a lista de desvios informada pela fábrica. Confirme se você está avaliando a primeira amostra de desenvolvimento, uma revisão visual ou uma amostra que servirá como referência de produção. Cada etapa responde a perguntas diferentes. Um protótipo com tecido temporário não aprova o material final enquanto essa limitação permanecer aberta.</p>
<p>Coloque ao lado da amostra o desenho, o método de medição, as referências de material e os requisitos de embalagem. Designe uma pessoa para consolidar comentários comerciais e de design, mantendo decisões especializadas de conformidade com o responsável adequado. Instruções contraditórias de vários compradores podem gerar uma nova versão que não atende a ninguém.</p>

<h2 id="physical-review">Quando fotos bastam e quando é necessária uma amostra física?</h2>
<p>Fotos ajudam a identificar proporções, marcas ausentes e problemas evidentes de posicionamento antes do envio internacional. Solicite vistas frontal, lateral e traseira na mesma pose, detalhes ampliados e fotos de medição com os pontos inicial e final visíveis. Guarde as imagens originais sem filtros. Um vídeo pode mostrar o comportamento de um produto sentado ou pendurado.</p>
<p>Fotos não comprovam com segurança o toque, a distribuição do enchimento ou a correspondência física da cor. Para essas decisões, inspecione a amostra real junto às referências acordadas e em condições consistentes. Registre se cada aprovação foi baseada em foto, vídeo ou avaliação física. Se o prazo impedir a análise do objeto, documente o que continua sem verificação em vez de transformar a ausência de evidência em aprovação.</p>

<h2 id="sample-checklist">O que o comprador deve verificar em uma amostra de pelúcia?</h2>
<div class="overflow-x-auto"><table><thead><tr><th scope="col">Área</th><th scope="col">Pergunta e registro</th></tr></thead><tbody>
<tr><th scope="row">Identidade do personagem</th><td>Expressão, silhueta, proporções e marcas características correspondem ao desenho aprovado?</td></tr>
<tr><th scope="row">Medidas e pose</th><td>Meça nos pontos e na postura acordados; registre os valores reais contra os limites definidos.</td></tr>
<tr><th scope="row">Materiais e enchimento</th><td>Compare tecido, cor, direção do pelo, maciez e distribuição; identifique substituições temporárias.</td></tr>
<tr><th scope="row">Acabamento visível</th><td>Registre costura aberta, bordado fora de posição, pelo preso ou assimetria contra os critérios acordados.</td></tr>
<tr><th scope="row">Acessórios e etiquetas</th><td>Confira posição, construção da fixação e versão da arte; encaminhe dúvidas de segurança para a avaliação adequada.</td></tr>
<tr><th scope="row">Embalagem</th><td>Verifique etiqueta, tag, saco ou caixa reais e se a embalagem altera o formato apresentado.</td></tr>
</tbody></table></div>
<p>Use este material como folha de avaliação do comprador, não como método de laboratório nem padrão completo de inspeção. Combine tolerâncias e critérios antes de ver a amostra. Se um item não puder ser avaliado, marque-o como pendente e registre qual evidência falta.</p>

<h2 id="revision-log">Como tornar os comentários de revisão executáveis?</h2>
<p>Use uma linha por problema: ID, revisão da amostra, local, observação, resultado solicitado, evidência, responsável e status. Anexe uma foto marcada para localizar o ponto, mas preserve também a imagem original. Separe um erro contra a especificação vigente de uma nova preferência de design, pois a segunda pode afetar custo e prazo.</p>
<p>“Deixe o rosto mais fofo” não dá uma direção verificável. Uma nota ilustrativa mais clara seria: “R-03, amostra B: os centros dos olhos parecem mais afastados que no desenho A; comparar os pontos marcados, propor correção de posição e enviar uma vista frontal antes de refazer a amostra”. É um exemplo de redação, não um problema de um pedido real.</p>
<p>Peça à fábrica que responda item por item e indique conflitos. Definam se é suficiente enviar nova foto, amostra de componente ou refazer a peça inteira. Confirme trabalho e cobranças adicionais; não pressuponha que toda revisão esteja incluída nem que corrigir um detalhe mantenha todas as outras medidas inalteradas.</p>

<h2 id="approval-gates">Qual é a diferença entre aprovar a amostra e liberar a produção?</h2>
<p>Mantenha decisões separadas para aparência criativa, materiais e construção finais, arte da embalagem, evidência de conformidade aplicável e autorização comercial de produção. Aprovar a posição de um olho não deve virar permissão para imprimir todas as etiquetas ou iniciar o pedido completo. Registre o alcance e as condições ainda pendentes.</p>
<p>Nos Estados Unidos, a <a href="${toySafety}">orientação da CPSC sobre segurança de brinquedos</a> explica que os requisitos dependem do produto e que ensaios e certificação têm seu próprio escopo etário. O checklist visual do comprador não é essa avaliação. O responsável por conformidade deve identificar requisitos e evidências do produto real; uma amostra visualmente aprovada não é certificado de segurança.</p>

<h2 id="approval-record">O que deve constar no registro escrito de aprovação?</h2>
<ul><li>ID do design, revisão da especificação, ID da amostra e data da decisão.</li><li>O que foi aprovado exatamente, método de avaliação e nome ou função do aprovador.</li><li>Revisões encerradas e pontos de bloqueio abertos, cada um com seu responsável.</li><li>Versões de material, bordado, etiqueta e embalagem incluídas na aprovação.</li><li>Local das amostras de referência e procedimento para mudanças futuras.</li></ul>
<p>Guarde a referência aprovada sem usá-la para demonstrações frequentes ou ensaios destrutivos. Se forem necessárias cópias, combine como elas serão verificadas contra o original. Use o mesmo registro na inspeção do lote e em reposições, mantendo a aceitação do lote e a liberação do embarque como decisões separadas.</p>`,
    },
  },
  "plush-toy-packaging-label-checklist": {
    es: {
      title: "Checklist de empaque para peluches: etiquetas, hangtags y cajas",
      excerpt: "Prepara un brief que separe marca, trazabilidad, identificación minorista y marcas de envío. Revisa artes, pruebas de impresión y supuestos de embalaje.",
      takeaway: "Un brief de empaque debe identificar cada etiqueta y nivel de embalaje, el responsable de la información, la revisión del arte, la ubicación y el estado de aprobación. Un hangtag, un código de barras minorista y un identificador de lote cumplen funciones distintas. Confirma requisitos de mercado y canal antes de imprimir; un diseño genérico no demuestra cumplimiento en todos los destinos.",
      content: `
<h2 id="packaging-layers">¿Qué niveles de empaque requieren decisiones separadas?</h2>
<p>Enumera por separado la etiqueta del producto, el hangtag, la bolsa o caja unitaria, cualquier empaque interior y la caja de transporte. “Empaque estándar” no aclara si incluye etiqueta de marca, código de barras minorista o caja individual. Solicita una descripción o referencia de cada nivel y asigna un responsable para su contenido y aprobación.</p>
<p>Empieza por el canal de venta y el destino. La exhibición en tienda, el envío directo al consumidor y una entrega masiva para eventos pueden requerir configuraciones distintas. Si varios mercados comparten el mismo diseño de peluche, identifica qué etiquetas o insertos cambian y cómo se separará el inventario terminado. No dejes esta distribución para el momento del embalaje.</p>

<h2 id="label-functions">¿Qué diferencia hay entre una etiqueta de marca y la información de trazabilidad?</h2>
<p>La etiqueta de marca identifica a la marca; el hangtag puede contar la historia del producto y llevar datos comerciales; las instrucciones de cuidado explican el método aprobado; la información de trazabilidad conecta la unidad con su origen y registros de producción. Pueden convivir en una misma etiqueta, pero ninguna sustituye automáticamente a las otras. Define contenido, posición y método de fijación para cada función necesaria.</p>
<p>Para productos infantiles en Estados Unidos, la <a href="${trackingLabels}">guía de etiquetas de rastreo de la CPSC</a> describe marcas identificadoras permanentes en el producto y su empaque cuando sea factible, de modo que puedan determinarse la empresa responsable, el lugar y fecha de producción y el lote u otra información de origen. Úsala como punto de partida específico para EE. UU., no como plantilla universal. El responsable de cumplimiento debe confirmar los requisitos del producto real.</p>
<p>No copies de un arte anterior datos desconocidos sobre fibras, cuidado, fabricante o seguridad solo porque caben en el diseño. Asigna a alguien para verificar cada campo. Un hangtag promocional desmontable no reemplaza automáticamente la información que deba permanecer en el producto.</p>

<h2 id="packaging-brief">¿Qué debe contener un brief de empaque?</h2>
<div class="overflow-x-auto"><table><thead><tr><th scope="col">Elemento</th><th scope="col">Instrucción escrita</th></tr></thead><tbody>
<tr><th scope="row">Etiqueta cosida</th><td>Responsable del contenido, texto e idioma aprobados, dimensiones, ubicación, fijación y revisión del arte.</td></tr>
<tr><th scope="row">Hangtag</th><td>Arte frontal y posterior, material y acabado, método de sujeción, referencia del producto y aprobación de prueba.</td></tr>
<tr><th scope="row">Identificación minorista</th><td>Identificador aprobado por el comprador, relación correcta con producto o variante, arte y ubicación del código.</td></tr>
<tr><th scope="row">Empaque unitario</th><td>Especificación de bolsa o caja, información requerida, orientación, compresión permitida y presentación al desempacar.</td></tr>
<tr><th scope="row">Empaque interior y caja</th><td>Unidades, surtido, marcas, dimensiones y pesos que se confirmarán mediante una prueba de embalaje.</td></tr>
<tr><th scope="row">Registro de liberación</th><td>Versión aprobada, aprobador, fecha, bloqueos restantes y tratamiento del material impreso obsoleto.</td></tr>
</tbody></table></div>
<p>Esta es una lista de entrega para producción, no un inventario legal exhaustivo. El contenido final depende de la construcción, edad prevista, destino y canal. Mantén los campos no resueltos como pendientes; no imprimas textos provisionales en un archivo de producción.</p>

<h2 id="barcode-proof">¿Cómo se revisa el código de barras antes de imprimir?</h2>
<p>Primero confirma que el identificador codificado corresponde al producto o variante correctos en los registros del comprador. Después revisa el símbolo impreso por separado. La <a href="${barcodeQuality}">lista de calidad de GS1</a> destaca el espacio libre alrededor del símbolo, el contraste, las dimensiones y ubicación apropiadas, y los daños u obstrucciones causados por el empaque. No estires ni recortes el código para encajarlo en un espacio decorativo.</p>
<p>Define quién verificará el código final y bajo qué requisitos del canal. Escanear una imagen en pantalla no equivale a revisar una etiqueta impresa o una superficie curva. Examina una prueba representativa de producción y repite la revisión cuando cambien tamaño del arte, sustrato, proceso de impresión o ubicación. Archiva la prueba aprobada con la referencia del producto.</p>

<h2 id="carton-trial">¿Por qué confirmar las cantidades mediante una prueba de embalaje?</h2>
<p>El tamaño propuesto de caja sigue siendo una estimación hasta embalar juntos el producto y el empaque unitario acordados. Registra unidades por caja, surtido, dimensiones medidas y pesos bruto y neto. Pregunta al equipo logístico qué datos necesita; evita cotizar transporte con un supuesto de caja que después cambia.</p>
<p>Si se propone compresión o empaque al vacío, revisa el producto real después de abrirlo según un procedimiento acordado: presentación, accesorios y recuperación de la forma. No todos los largos de pelo, rellenos o adornos toleran el mismo tratamiento. Confirma la decisión comercial después de revisar juntos apariencia y empaque.</p>

<h2 id="print-release">¿Qué debe cerrarse antes de liberar etiquetas y cajas?</h2>
<ol><li>Confirma texto final, idioma, identidad del producto y responsables de cada dato.</li><li>Aprueba el arte vigente en el formato de etiqueta o empaque previsto, incluidos ambos lados cuando corresponda.</li><li>Cierra con los responsables los puntos de cumplimiento y revisión del canal.</li><li>Confirma cantidades por variante y mercado, incluido cualquier sobrante impreso autorizado.</li><li>Archiva las pruebas aprobadas y retira de producción todos los archivos obsoletos.</li></ol>
<p>Adjunta el brief de empaque a la RFQ existente para incluir impresión, embalaje y pruebas en la cotización. En una reposición, actualiza la información que depende del lote y verifica si cambiaron las instrucciones del canal; “igual que la última vez” no es una liberación completa.</p>`,
    },
    pt: {
      title: "Checklist de embalagem para pelúcias: etiquetas, tags e caixas",
      excerpt: "Prepare um briefing que separe marca, rastreabilidade, identificação de varejo e marcações de transporte. Revise artes, provas de impressão e premissas de encaixotamento.",
      takeaway: "Um briefing de embalagem deve identificar cada etiqueta e camada de acondicionamento, o responsável pela informação, a revisão da arte, a posição e o status de aprovação. Tag, código de barras de varejo e identificador de lote têm funções diferentes. Confirme exigências do mercado e do canal antes de imprimir; um layout genérico não comprova conformidade para todos os destinos.",
      content: `
<h2 id="packaging-layers">Quais camadas de embalagem exigem decisões separadas?</h2>
<p>Liste separadamente a etiqueta do produto, a tag, o saco ou caixa unitária, a embalagem interna e a caixa de transporte. “Embalagem padrão” não esclarece se estão incluídos tag da marca, código de barras de varejo ou caixa individual. Peça uma descrição ou referência de cada camada e designe um responsável pelo conteúdo e pela aprovação.</p>
<p>Comece pelo canal de venda e destino. Exposição em loja, envio direto ao consumidor e entrega em volume para eventos podem exigir configurações diferentes. Se vários mercados compartilham o mesmo design, identifique quais etiquetas ou folhetos mudam e como o estoque acabado será separado. Não deixe essa distribuição para o início do empacotamento.</p>

<h2 id="label-functions">Qual é a diferença entre etiqueta de marca e informação de rastreabilidade?</h2>
<p>A etiqueta de marca identifica a marca; a tag pode contar a história do produto e levar dados comerciais; as instruções de cuidado explicam o método aprovado; as informações de rastreabilidade conectam a unidade à sua origem e aos registros de produção. Essas funções podem ocupar a mesma etiqueta, mas uma não substitui automaticamente a outra. Defina conteúdo, posição e método de fixação para cada função necessária.</p>
<p>Para produtos infantis nos Estados Unidos, a <a href="${trackingLabels}">orientação da CPSC sobre tracking labels</a> descreve marcas identificadoras permanentes no produto e na embalagem, quando praticável, permitindo determinar a empresa responsável, o local e a data de produção e o lote ou outra informação de origem. Use-a como ponto de partida específico para os EUA, não como modelo universal. O responsável por conformidade deve confirmar os requisitos do produto real.</p>
<p>Não copie de uma arte antiga dados desconhecidos sobre fibras, cuidados, fabricante ou segurança apenas porque cabem no layout. Designe alguém para verificar cada campo. Uma tag promocional removível não substitui automaticamente uma informação que deva permanecer no produto.</p>

<h2 id="packaging-brief">O que deve constar no briefing de embalagem?</h2>
<div class="overflow-x-auto"><table><thead><tr><th scope="col">Item</th><th scope="col">Instrução por escrito</th></tr></thead><tbody>
<tr><th scope="row">Etiqueta costurada</th><td>Responsável pelo conteúdo, texto e idioma aprovados, dimensões, posição, fixação e revisão da arte.</td></tr>
<tr><th scope="row">Tag</th><td>Arte de frente e verso, material e acabamento, forma de fixação, referência do produto e aprovação da prova.</td></tr>
<tr><th scope="row">Identificação de varejo</th><td>Identificador aprovado pelo comprador, vínculo correto com produto ou variante, arte e posição do código.</td></tr>
<tr><th scope="row">Embalagem unitária</th><td>Especificação do saco ou caixa, informação obrigatória, orientação, compressão permitida e apresentação ao abrir.</td></tr>
<tr><th scope="row">Embalagem interna e caixa</th><td>Unidades, sortimento, marcações, dimensões e pesos a confirmar em um teste de empacotamento.</td></tr>
<tr><th scope="row">Registro de liberação</th><td>Versão aprovada, aprovador, data, bloqueios pendentes e destino do material impresso obsoleto.</td></tr>
</tbody></table></div>
<p>Este é um checklist de entrega para produção, não uma lista legal exaustiva. O conteúdo final depende da construção, idade prevista, destino e canal. Mantenha campos não resolvidos como pendentes; não imprima textos provisórios em um arquivo de produção.</p>

<h2 id="barcode-proof">Como revisar a arte do código de barras antes da impressão?</h2>
<p>Primeiro confirme se o identificador codificado corresponde ao produto ou variante corretos nos registros do comprador. Depois avalie separadamente o símbolo impresso. O <a href="${barcodeQuality}">checklist de qualidade da GS1</a> destaca espaço livre ao redor do símbolo, contraste, dimensões e posição adequadas e danos ou obstruções causados pela embalagem. Não estique nem recorte o código para caber em um espaço decorativo.</p>
<p>Defina quem verificará o código final e de acordo com quais exigências do canal. Escanear uma imagem na tela não equivale a avaliar uma etiqueta impressa ou uma superfície curva. Examine uma prova representativa da produção e repita a avaliação quando mudarem tamanho da arte, substrato, processo de impressão ou posição. Arquive a prova aprovada com a referência do produto.</p>

<h2 id="carton-trial">Por que confirmar quantidades com um teste de empacotamento?</h2>
<p>O tamanho proposto da caixa continua sendo uma estimativa até que o produto e a embalagem unitária acordados sejam acondicionados juntos. Registre unidades por caixa, sortimento, dimensões medidas e pesos bruto e líquido. Pergunte à equipe logística quais dados são necessários; evite cotar frete com uma premissa de caixa que depois muda.</p>
<p>Se houver proposta de compressão ou embalagem a vácuo, avalie o produto real após a abertura conforme um procedimento acordado: apresentação, acessórios e recuperação da forma. Nem todo comprimento de pelo, enchimento ou decoração tolera o mesmo tratamento. Confirme a escolha comercial somente depois de analisar em conjunto aparência e embalagem.</p>

<h2 id="print-release">O que deve ser encerrado antes de liberar etiquetas e caixas?</h2>
<ol><li>Confirme texto final, idioma, identidade do produto e responsáveis por cada dado.</li><li>Aprove a arte vigente no formato de etiqueta ou embalagem previsto, incluindo os dois lados quando aplicável.</li><li>Encerre com os responsáveis os pontos de conformidade e de revisão do canal.</li><li>Confirme quantidades por variante e mercado, incluindo eventual sobra impressa autorizada.</li><li>Arquive as provas aprovadas e retire da produção todos os arquivos obsoletos.</li></ol>
<p>Anexe o briefing de embalagem à RFQ existente para incluir impressão, acondicionamento e provas na cotação. Em uma reposição, atualize os dados que dependem do lote e verifique se as instruções do canal mudaram; “igual ao pedido anterior” não é uma liberação completa.</p>`,
    },
  },
  "plush-reorder-consistency-checklist": {
    es: {
      title: "Consistencia en reposiciones de peluches: muestra patrón y control de cambios",
      excerpt: "Crea un paquete de referencia para reposiciones, revisa sustituciones de material y define puntos de aprobación. Usa control de cambios en vez de “igual que antes”.",
      takeaway: "Las reposiciones consistentes necesitan una referencia física aprobada y una especificación versionada de materiales, construcción, etiquetas y empaque. Vuelve a confirmar la disponibilidad y registra cada sustitución propuesta antes de producir. Una muestra patrón sirve para comparar; no promete variación cero ni demuestra que un lote nuevo cumple todos los requisitos.",
      content: `
<h2 id="reorder-reference">¿Qué debe contener el paquete de referencia para una reposición?</h2>
<p>Empieza con el ID de la muestra aprobada y la especificación que realmente la produjo. Incluye revisión de patrón o construcción, referencias de tela y color, requisitos de relleno, arte de bordado, accesorios, etiquetas e instrucciones de empaque. Añade el registro de aprobación original y cualquier desviación autorizada para ese pedido.</p>
<p>Comprueba que la orden de compra identifique el mismo diseño y revisión. Un apodo del producto o un pedido anterior ayudan a localizar archivos, pero no describen todas las decisiones técnicas. Mantén los documentos comercialmente sensibles dentro del equipo autorizado; una guía pública no exige revelar arte ni precios de clientes.</p>

<h2 id="golden-sample">¿Cómo se debe conservar y usar una muestra patrón?</h2>
<p>Utiliza “muestra patrón” para la referencia física que ambas partes identificaron y aprobaron. Etiquétala con diseño, revisión, fecha y alcance de aprobación. Protégela de condiciones o manipulación que puedan alterar su aspecto. Conserva fotografías y valores medidos como apoyo, no como sustitución completa del objeto físico.</p>
<p>Si comprador, fábrica e inspector necesitan copias separadas, acuerden cómo compararlas y aceptarlas. No supongas que todas las muestras de desarrollo son equivalentes. Si la referencia se daña, ensucia o deja de ser fiable, aprueba un reemplazo contra la especificación conservada; no conviertas silenciosamente su estado alterado en el nuevo estándar.</p>

<h2 id="material-review">¿Qué debe revisarse antes de repetir el pedido?</h2>
<div class="overflow-x-auto"><table><thead><tr><th scope="col">Control</th><th scope="col">Pregunta antes de liberar</th></tr></thead><tbody>
<tr><th scope="row">Tela y color</th><td>¿Está disponible el material especificado? ¿Qué referencia física y condiciones regirán la revisión del lote?</td></tr>
<tr><th scope="row">Relleno y construcción</th><td>¿Siguen iguales relleno, patrón, bordado y accesorios? Enumera cualquier sustitución propuesta.</td></tr>
<tr><th scope="row">Etiquetas y empaque</th><td>¿Qué arte está vigente, qué datos cambian por lote y cambiaron las instrucciones del destino o canal?</td></tr>
<tr><th scope="row">Cantidad y calendario</th><td>¿Se confirmaron cantidad por diseño, colores, mínimos de componentes y el nuevo plan de entrega?</td></tr>
<tr><th scope="row">Calidad y cumplimiento</th><td>¿Qué criterios de inspección aplican y acepta el responsable la evidencia para este producto y mercado?</td></tr>
</tbody></table></div>
<p>Una descripción repetida como “peluche blanco de pelo corto” es menos precisa que una referencia aprobada y una comparación documentada. Compara el material propuesto con esa referencia; no prometas un color idéntico porque el proveedor siga siendo el mismo. Acuerda criterios de aceptación antes de producir y el proceso para resolver diferencias discutidas.</p>

<h2 id="change-log">¿Cómo controlar sustituciones y cambios de diseño?</h2>
<p>Exige una solicitud escrita antes de usar una sustitución. Registra ID del cambio, especificación anterior y propuesta, razón, producto y lote afectados, muestra o documento de apoyo, efecto en costo y calendario, revisor y estado de liberación. “Material equivalente” es una propuesta que debe evaluarse, no una aprobación.</p>
<p>Una entrada ilustrativa podría decir: “C-02: tela original no disponible; muestra alternativa pendiente de comparación; pedido afectado sin liberar para corte; comprador revisará apariencia y responsable técnico revisará cobertura de evidencia”. No se presupone resultado. El cambio permanece abierto hasta registrar las decisiones requeridas.</p>
<p>Revisa también los cambios solicitados por el comprador. Una nueva unión, otro relleno, una edad distinta o un nuevo destino pueden generar preguntas más allá de la apariencia. El responsable de cumplimiento debe decidir si la evidencia existente sigue cubriendo el producto modificado y qué revisión adicional se necesita. No asumas que un informe anterior cubre todas las configuraciones futuras.</p>

<h2 id="production-hold-points">¿Dónde conviene establecer puntos de bloqueo?</h2>
<ol><li>Antes de usar materiales: resolver faltantes y alternativas propuestas.</li><li>Antes de comprometer la construcción modificada: aprobar la muestra o evidencia requerida.</li><li>Antes de imprimir: liberar las versiones correctas de etiquetas y empaque con datos vigentes del lote.</li><li>Antes del envío: completar la inspección acordada y resolver desviaciones abiertas mediante el proceso autorizado.</li></ol>
<p>Acuerda estos puntos con el proveedor e identifica quién puede liberar cada uno. Un bloqueo solo funciona si producción recibe la instrucción a tiempo. Evita una aprobación vaga como “se ve bien, continúen” cuando queden decisiones de material o empaque pendientes. Si solo se aprueba un elemento, registra ese alcance limitado.</p>

<h2 id="batch-records">¿Qué registros facilitan la siguiente reposición?</h2>
<p>Cierra el pedido con un registro de lo realmente producido: revisiones aprobadas, cambios aceptados, referencias de material y lote, inspecciones, configuración de empaque e identificadores de envío. Mantén visibles los asuntos no resueltos con responsable y disposición acordada. No sobrescribas los archivos del pedido anterior al guardar una nueva versión.</p>
<p>Analiza devoluciones o comentarios contra el lote correspondiente; no supongas que todo problema nació en producción ni que todos los lotes comparten una causa. Fotos, ID del producto afectado y descripción son evidencia inicial, pero la conclusión requiere investigación. Incorpora los hallazgos confirmados a la siguiente especificación o plan de inspección.</p>
<p>En la próxima RFQ, envía el paquete de referencia vigente y enumera qué permanece igual y qué debe revisarse. Vuelve a confirmar condiciones comerciales y capacidad. Un registro disciplinado mejora la comunicación, pero no garantiza variación cero, descuentos automáticos ni disponibilidad inmediata.</p>`,
    },
    pt: {
      title: "Consistência em reposições de pelúcias: amostra padrão e controle de mudanças",
      excerpt: "Monte um pacote de referência para reposições, avalie substituições de material e defina pontos de aprovação. Use controle de mudanças em vez de “igual ao anterior”.",
      takeaway: "Reposições consistentes precisam de uma referência física aprovada e de uma especificação versionada para materiais, construção, etiquetas e embalagem. Confirme novamente a disponibilidade e registre toda substituição proposta antes de produzir. A amostra padrão é referência de comparação; não promete variação zero nem comprova que um novo lote atende a todos os requisitos.",
      content: `
<h2 id="reorder-reference">O que deve constar no pacote de referência da reposição?</h2>
<p>Comece pelo ID da amostra aprovada e pela especificação que realmente a produziu. Inclua revisão de molde ou construção, referências de tecido e cor, requisitos de enchimento, arte de bordado, acessórios, etiquetas e instruções de embalagem. Acrescente o registro de aprovação original e qualquer desvio autorizado naquele pedido.</p>
<p>Confira se o pedido de compra identifica o mesmo design e a mesma revisão. Um apelido do produto ou número de pedido antigo ajuda a localizar arquivos, mas não descreve todas as decisões técnicas. Mantenha documentos comercialmente sensíveis dentro da equipe autorizada; uma orientação pública não exige divulgar artes ou preços de clientes.</p>

<h2 id="golden-sample">Como armazenar e usar uma amostra padrão?</h2>
<p>Use “amostra padrão” para a referência física identificada e aprovada por ambas as partes. Etiquete-a com design, revisão, data e escopo da aprovação. Proteja-a de condições ou manuseio que possam alterar sua aparência. Guarde fotos e medidas como registros de apoio, não como substituição completa do objeto físico.</p>
<p>Se comprador, fábrica e inspetor precisarem de cópias separadas, combinem como serão comparadas e aceitas. Não suponha que toda amostra de desenvolvimento seja equivalente. Se a referência for danificada, suja ou deixar de ser confiável, aprove uma substituta contra a especificação preservada; não transforme silenciosamente seu estado alterado em novo padrão.</p>

<h2 id="material-review">O que precisa ser verificado antes de repetir o pedido?</h2>
<div class="overflow-x-auto"><table><thead><tr><th scope="col">Verificação</th><th scope="col">Pergunta antes da liberação</th></tr></thead><tbody>
<tr><th scope="row">Tecido e cor</th><td>O material especificado está disponível? Qual referência física e quais condições orientarão a avaliação do lote?</td></tr>
<tr><th scope="row">Enchimento e construção</th><td>Enchimento, molde, bordado e acessórios continuam iguais? Liste qualquer substituição proposta.</td></tr>
<tr><th scope="row">Etiquetas e embalagem</th><td>Qual arte está vigente, quais dados mudam por lote e as instruções do destino ou canal foram alteradas?</td></tr>
<tr><th scope="row">Quantidade e cronograma</th><td>Foram confirmados quantidade por design, divisão de cores, mínimos de componentes e novo plano de entrega?</td></tr>
<tr><th scope="row">Qualidade e conformidade</th><td>Quais critérios de inspeção se aplicam e o responsável aceita a evidência deste produto e mercado?</td></tr>
</tbody></table></div>
<p>Uma descrição repetida como “pelúcia branca de pelo curto” é menos precisa do que uma referência aprovada com comparação documentada. Compare o material proposto com essa referência; não prometa cor idêntica só porque o fornecedor continua o mesmo. Combine os critérios de aceitação antes da produção e como diferenças contestadas serão avaliadas.</p>

<h2 id="change-log">Como controlar substituições e mudanças de design?</h2>
<p>Exija uma solicitação por escrito antes de usar qualquer substituição. Registre ID da mudança, especificação anterior e proposta, motivo, produto e lote afetados, amostra ou documento de apoio, efeitos em custo e prazo, revisor e status de liberação. “Material equivalente” é uma proposta que precisa de avaliação, não uma aprovação.</p>
<p>Um registro ilustrativo poderia dizer: “C-02: tecido original indisponível; amostra alternativa pendente de comparação; pedido afetado não liberado para corte; comprador avaliará aparência e responsável técnico avaliará a cobertura da evidência”. Nenhum resultado é pressuposto. A mudança permanece aberta até que as decisões necessárias sejam registradas.</p>
<p>Avalie também alterações solicitadas pelo comprador. Nova fixação, outro enchimento, mudança de faixa etária ou novo destino podem levantar questões além da aparência. O responsável por conformidade deve decidir se a evidência existente ainda cobre o produto alterado e qual revisão adicional é necessária. Não suponha que um relatório anterior abrange todas as configurações futuras.</p>

<h2 id="production-hold-points">Onde devem ficar os pontos de bloqueio da aprovação?</h2>
<ol><li>Antes do uso de materiais: resolver indisponibilidades e alternativas propostas.</li><li>Antes de comprometer a construção alterada: aprovar a amostra ou a evidência exigida.</li><li>Antes da impressão: liberar as versões corretas de etiquetas e embalagem com dados atuais do lote.</li><li>Antes do envio: concluir a inspeção acordada e resolver desvios abertos pelo processo autorizado.</li></ol>
<p>Combine esses pontos com o fornecedor e identifique quem pode liberar cada um. Um bloqueio só funciona se a produção receber a instrução a tempo. Evite uma aprovação vaga como “parece bom, prossigam” quando decisões de material ou embalagem continuam pendentes. Se apenas um elemento for aprovado, registre esse alcance limitado.</p>

<h2 id="batch-records">Quais registros facilitam a próxima reposição?</h2>
<p>Encerre o pedido com um registro do que foi efetivamente produzido: revisões aprovadas, mudanças aceitas, referências de material e lote, inspeções, configuração de embalagem e identificadores de envio. Mantenha questões não resolvidas visíveis, com responsável e tratamento acordado. Não sobrescreva os arquivos do pedido anterior ao arquivar uma nova versão.</p>
<p>Analise devoluções ou comentários contra o lote correspondente; não suponha que todo problema nasceu na produção nem que todos os lotes têm a mesma causa. Fotos, ID do produto afetado e descrição do problema são evidências iniciais, mas a conclusão exige investigação. Leve os achados confirmados à próxima especificação ou ao plano de inspeção.</p>
<p>Na próxima RFQ, envie o pacote de referência vigente e liste o que permanece igual e o que precisa de revisão. Confirme novamente condições comerciais e capacidade. Um registro disciplinado melhora a comunicação, mas não garante variação zero, desconto automático nem disponibilidade imediata.</p>`,
    },
  },
} satisfies Record<ProductionGuideSlug, Record<PostTranslationLocale, LocalizedBlogCopy>>;
