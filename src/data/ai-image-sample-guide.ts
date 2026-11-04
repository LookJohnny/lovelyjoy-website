import type { BlogPost } from "./posts";
import { COMPANY_FACTS } from "./company-facts";

const copyrightAi = "https://www.copyright.gov/ai/";
const toySafety = "https://www.cpsc.gov/Business--Manufacturing/Business-Education/Toy-Safety";

export const aiImageToPlushSampleGuide: BlogPost = {
  slug: "ai-image-to-plush-sample",
  titleEn: "From AI Image to Plush Sample: Our Manufacturing Workflow and Buyer Guide",
  titleCn: "AI 生成图片如何变成毛绒玩具实物样品：我们的优势与打样指南",
  excerptEn:
    "Learn how LovelyJoy turns an AI-generated character image into a manufacturable plush brief, pattern, material plan and physical sample without treating the render as a finished specification.",
  excerptCn:
    "了解 LovelyJoy 如何把 AI 生成的角色图拆解为可生产的毛绒规格、纸样、材料方案和实物样品，并避免把效果图误当成完整生产文件。",
  takeawayEn:
    "An AI-generated image can be a useful concept reference, but it is not a sewing pattern or product specification. To create a physical plush sample, we clarify ownership and intended use, resolve missing views, define size and materials, translate visual features into seams and decoration, make a pattern, build a sample and record revisions. LovelyJoy's advantage is the connected handoff between design interpretation, pattern development, material selection and manufacturing review, supported by a published team of 50+ designers and pattern makers.",
  takeawayCn:
    `AI 生成图片可以作为概念参考，但不是纸样或产品规格。要把它做成实物毛绒样品，需要确认图片权利与用途、补齐缺失视角、定义尺寸和材料、把视觉特征转换为车缝与装饰工艺、制作纸样、完成样品并记录修改。LovelyJoy 的优势不是“一键还原”，而是由公开的 ${COMPANY_FACTS.designTeam}+ 设计与打版团队把创意理解、纸样开发、材料选择和生产评审连续衔接。`,
  date: "2026-09-10",
  category: "guide",
  image: "/images/products/collection.jpeg",
  relatedSlugs: ["custom-plush-artwork-checklist", "plush-sample-approval-checklist"],
  servicePath: "/oem-plush-manufacturer",
  sources: [
    { url: copyrightAi, title: "U.S. Copyright Office: Copyright and Artificial Intelligence" },
    { url: toySafety, title: "CPSC: Toy Safety Business Guidance" },
  ],
  translations: {
    es: {
      title: "De imagen de IA a muestra de peluche: nuestro proceso y guía para compradores",
      excerpt:
        "Descubre cómo LovelyJoy convierte una imagen de personaje generada por IA en un brief fabricable, un patrón, un plan de materiales y una muestra física.",
      takeaway:
        `Una imagen generada por IA puede servir como referencia conceptual, pero no es un patrón de costura ni una especificación de producto. Para crear una muestra física, aclaramos derechos y uso, resolvemos vistas faltantes, definimos tamaño y materiales, traducimos los rasgos visuales a costuras y decoración, desarrollamos el patrón, confeccionamos la muestra y registramos las revisiones. La ventaja de LovelyJoy es conectar interpretación del diseño, patronaje, selección de materiales y revisión de fabricación con un equipo publicado de más de ${COMPANY_FACTS.designTeam} diseñadores y patronistas.`,
      content: `
<h2 id="ai-image-limit">¿Por qué una imagen generada por IA no está lista para fabricar?</h2>
<p>Una imagen de IA comunica estilo, color y personalidad con rapidez. Puede ayudar a un comprador a explicar una idea antes de tener ilustraciones técnicas. Sin embargo, el generador optimiza una vista visual, no la construcción de un objeto de tela. La imagen puede ocultar la espalda, cambiar detalles entre lados, mezclar texturas imposibles, mostrar accesorios sin una unión clara o crear proporciones que no se sostienen como peluche.</p>
<p>Por eso tratamos la imagen como punto de partida, no como promesa de reproducción exacta. Antes de cotizar el desarrollo, separamos tres cosas: los rasgos de identidad que deben conservarse, las decisiones técnicas que necesita resolver la fábrica y los detalles todavía abiertos. El resultado esperado no es “copiar píxeles”, sino producir una interpretación tridimensional aprobable, repetible y adecuada para el uso previsto.</p>

<h2 id="buyer-inputs">¿Qué debe enviar el comprador junto con la imagen de IA?</h2>
<p>Envía el archivo de mayor resolución disponible y explica qué partes son obligatorias. Añade nombre o ID del diseño, tamaño final, pose, cantidad por diseño, público previsto, mercados de venta, fecha necesaria y tipo de empaque. Si la imagen no muestra un costado o la espalda, no inventes esa información en silencio: márcala como pendiente y autoriza una propuesta para revisión.</p>
<div class="overflow-x-auto"><table><thead><tr><th scope="col">Información</th><th scope="col">Qué debe aclarar</th></tr></thead><tbody>
<tr><th scope="row">Referencia visual</th><td>Imagen original, acercamientos, rasgos que no pueden cambiar y referencias que solo indican estilo.</td></tr>
<tr><th scope="row">Forma y medidas</th><td>Pose, altura final y puntos de medición; indica si orejas, sombrero o accesorios cuentan en la medida.</td></tr>
<tr><th scope="row">Material y tacto</th><td>Textura deseada, pelo corto o largo, firmeza del relleno y zonas abiertas a alternativas.</td></tr>
<tr><th scope="row">Detalles</th><td>Elementos bordados, aplicados, impresos, desmontables o tridimensionales y su prioridad visual.</td></tr>
<tr><th scope="row">Uso comercial</th><td>Audiencia, canal, mercados, empaque, titular de la marca o personaje y aprobador del proyecto.</td></tr>
</tbody></table></div>
<p>También conviene enviar una nota escrita sobre cómo se creó la imagen, qué herramienta se utilizó, qué aportes humanos o archivos propios se incorporaron y quién está autorizado a aprobar el personaje. Esto no demuestra por sí solo la titularidad, pero evita que la cadena de desarrollo dependa de una captura sin procedencia.</p>

<h2 id="feasibility-review">¿Cómo convertimos la estética de la IA en decisiones fabricables?</h2>
<p>Primero descomponemos el personaje en volúmenes: cabeza, hocico, cuerpo, extremidades, orejas, cola, ropa y accesorios. Después identificamos dónde pueden ir costuras, pinzas y uniones sin perder la expresión. Una sombra dibujada quizá deba convertirse en un panel de otro color; un brillo del ojo puede resolverse con bordado; una forma flotante puede necesitar una unión visible o eliminarse.</p>
<p>Revisamos simetría, equilibrio, estabilidad de la pose, densidad de detalles y acceso para coser y rellenar. También señalamos contradicciones. Si la vista frontal tiene dos orejas distintas o una mano aparece con diferente número de dedos, el comprador debe elegir una intención antes del patrón. Cuando un detalle es demasiado fino para la escala solicitada, presentamos una alternativa técnica en lugar de reducirlo sin aprobación.</p>
<p>Color y textura se confirman con referencias físicas, no solo con la pantalla. El pelo, la dirección del tejido, el relleno y la profundidad del bordado cambian cómo se percibe el volumen. Una muestra permite evaluar esas decisiones; el render no puede probar tacto, peso, recuperación después del empaque ni estabilidad.</p>

<h2 id="development-workflow">¿Cuál es el proceso desde la imagen hasta la primera muestra?</h2>
<ol><li><strong>Recepción y alcance:</strong> registramos el archivo, la versión, el uso previsto, el mercado, el tamaño y las preguntas abiertas.</li><li><strong>Despiece visual:</strong> identificamos volúmenes, rasgos críticos, detalles contradictorios y vistas que faltan.</li><li><strong>Brief fabricable:</strong> acordamos medidas, materiales por zona, técnicas decorativas, etiqueta y empaque preliminar.</li><li><strong>Propuesta técnica:</strong> el equipo plantea costuras, estructura, simplificaciones necesarias y puntos que requieren aprobación.</li><li><strong>Patrón y materiales:</strong> se desarrolla el patrón y se seleccionan materiales representativos según el brief aprobado.</li><li><strong>Confección de muestra:</strong> se cortan y cosen las piezas, se aplica la decoración, se rellena y se ajusta la forma.</li><li><strong>Revisión documentada:</strong> comparamos la muestra con la versión acordada y registramos cada corrección antes de repetir o aprobar.</li></ol>
<p>El plazo publicado de muestreo de LovelyJoy es de 7 a 15 días laborables, pero empieza solo después de confirmar por escrito el brief, la disponibilidad, el cargo de muestra y el alcance de revisión. Un concepto con vistas contradictorias, materiales especiales o varias rondas de cambio puede requerir otra planificación.</p>

<h2 id="lovelyjoy-advantages">¿Qué ventaja ofrece LovelyJoy en este tipo de proyecto?</h2>
<p>La ventaja no es un convertidor automático de imagen a peluche. Es una cadena de trabajo conectada. LovelyJoy publica un equipo de más de ${COMPANY_FACTS.designTeam} diseñadores y patronistas, de modo que la interpretación creativa puede pasar a revisión de patrón, selección de material y preparación de muestra dentro del mismo flujo de fabricación. Esto permite señalar antes los detalles visualmente atractivos que todavía no tienen una solución de costura.</p>
<ul><li><strong>Empezar con información incompleta:</strong> una imagen puede iniciar la revisión de viabilidad, mientras las vistas y medidas ausentes quedan registradas como decisiones pendientes.</li><li><strong>Traducir, no copiar:</strong> explicamos cómo un efecto visual puede convertirse en panel, bordado, aplique, accesorio o volumen relleno.</li><li><strong>Comparar opciones físicas:</strong> las alternativas de tejido y técnica se evalúan por apariencia, tacto, construcción y requisitos del proyecto.</li><li><strong>Conservar versiones:</strong> el concepto, el brief, la muestra y las correcciones usan un ID común para que una imagen nueva no reemplace silenciosamente una aprobación anterior.</li><li><strong>Conectar con producción:</strong> el patrón, la especificación de material y la muestra aprobada pueden formar la referencia para cotización y producción, sujetos a confirmación escrita.</li></ul>
<p>Este método reduce la adivinación, pero no garantiza que la primera muestra sea idéntica al render ni que toda característica sea viable. La calidad de la decisión depende de respuestas claras, materiales disponibles, revisión física y aprobación oportuna de ambas partes.</p>

<h2 id="sample-revision">¿Cómo se debe revisar y corregir la muestra física?</h2>
<p>Revisa la muestra desde frente, lados, espalda, arriba y abajo. Mide usando los mismos puntos del brief. Evalúa silueta, relación cabeza-cuerpo, expresión, ubicación del rostro, simetría, pose, tacto, accesorios, etiquetas y presentación después de desempacar. Fotografía la muestra sobre un fondo sencillo y conserva el archivo original de cada toma.</p>
<p>No escribas solamente “hazlo más parecido a la imagen”. Asigna un número a cada observación, indica su ubicación, describe lo que ves y define el resultado deseado. Por ejemplo: “R-02, muestra A, vista frontal: los ojos parecen más separados que en la referencia aprobada; comprobar los puntos marcados y enviar una propuesta de posición antes de rehacer”. Distingue una desviación del brief de una nueva preferencia creativa, porque una nueva preferencia puede afectar costo y plazo.</p>
<p>La aprobación final debe identificar la muestra, el patrón, los materiales, el bordado, los accesorios y los archivos de etiqueta que cubre. La aprobación de una foto no debe interpretarse automáticamente como autorización para producción masiva.</p>

<h2 id="rights-compliance">¿Qué debemos confirmar sobre derechos, seguridad y cumplimiento?</h2>
<p>La persona que envía la imagen debe revisar las condiciones de la herramienta de IA, los derechos sobre cualquier imagen de entrada, marcas, personajes, personas o estilos de terceros y su autorización para fabricar y vender el producto. Guarda prompts relevantes, archivos de entrada, versiones, trabajo humano y acuerdos de propiedad. La página de <a href="${copyrightAi}">Copyright and Artificial Intelligence de la Oficina de Copyright de Estados Unidos</a> explica que las cuestiones de autoría humana y protección de resultados de IA requieren un análisis específico. Es una referencia estadounidense, no una verificación de titularidad ni asesoría legal para todos los mercados.</p>
<p>Por separado, una imagen bonita no demuestra que un juguete sea seguro. Edad prevista, piezas pequeñas, cordones, uniones, materiales, etiquetado y pruebas aplicables dependen del producto y del destino. La <a href="${toySafety}">guía empresarial de seguridad de juguetes de la CPSC</a> muestra, para Estados Unidos, que una empresa debe identificar qué requisitos se aplican a su producto concreto. La revisión visual de LovelyJoy no sustituye la evaluación de cumplimiento, los ensayos ni la certificación que correspondan.</p>

<h2 id="ai-image-rfq">¿Qué lista debes enviar para solicitar una muestra?</h2>
<ul><li>Imagen de IA en alta resolución, ID de diseño y fecha o número de versión.</li><li>Explicación de qué rasgos son obligatorios, cuáles son inspiración y cuáles están abiertos a propuesta.</li><li>Pose, tamaño final, puntos de medición y cantidad prevista por diseño.</li><li>Preferencias de tejido, color, tacto, relleno, bordado, accesorios, etiqueta y empaque.</li><li>Vistas faltantes, contradicciones conocidas y persona autorizada para resolverlas.</li><li>Público, uso, mercados de venta y responsable de revisar derechos y cumplimiento.</li><li>Fecha necesaria, alcance de muestra, rondas de revisión y entregables que deben cotizarse.</li></ul>
<p>Adjunta esta lista a la plantilla de RFQ y conserva un único registro de decisiones. Si solo tienes una imagen, sigue siendo posible comenzar: envíala como concepto e indica claramente qué necesitas que nuestro equipo proponga. La cotización, la tarifa de muestra, las revisiones, el MOQ y el calendario se confirman para el proyecto específico por escrito.</p>`,
    },
    pt: {
      title: "Da imagem de IA à amostra de pelúcia: nosso processo e guia do comprador",
      excerpt:
        "Veja como a LovelyJoy transforma uma imagem de personagem gerada por IA em briefing fabricável, molde, plano de materiais e amostra física.",
      takeaway:
        `Uma imagem gerada por IA pode ser uma boa referência conceitual, mas não é um molde de costura nem uma especificação de produto. Para criar uma amostra física, esclarecemos direitos e uso, resolvemos vistas ausentes, definimos tamanho e materiais, traduzimos características visuais em costuras e decoração, desenvolvemos o molde, produzimos a amostra e registramos revisões. A vantagem da LovelyJoy é conectar interpretação do design, modelagem, seleção de materiais e análise de fabricação com uma equipe publicada de mais de ${COMPANY_FACTS.designTeam} designers e modelistas.`,
      content: `
<h2 id="ai-image-limit">Por que uma imagem gerada por IA não está pronta para fabricação?</h2>
<p>Uma imagem de IA comunica estilo, cor e personalidade com rapidez. Ela pode ajudar o comprador a explicar uma ideia antes de possuir desenhos técnicos. Porém, o gerador otimiza uma vista visual, não a construção de um objeto em tecido. A imagem pode esconder as costas, mudar detalhes de um lado para o outro, misturar texturas inviáveis, mostrar acessórios sem uma fixação definida ou criar proporções que não se sustentam como pelúcia.</p>
<p>Por isso tratamos a imagem como ponto de partida, não como promessa de reprodução exata. Antes de cotar o desenvolvimento, separamos três grupos: características de identidade que devem ser preservadas, decisões técnicas que a fábrica precisa resolver e detalhes ainda em aberto. O objetivo não é “copiar pixels”, mas criar uma interpretação tridimensional aprovável, repetível e adequada ao uso pretendido.</p>

<h2 id="buyer-inputs">O que o comprador deve enviar junto com a imagem de IA?</h2>
<p>Envie o arquivo de maior resolução disponível e explique quais partes são obrigatórias. Acrescente nome ou ID do design, tamanho final, pose, quantidade por design, público pretendido, mercados de venda, data necessária e tipo de embalagem. Se a imagem não mostrar uma lateral ou as costas, não preencha a lacuna silenciosamente: marque-a como pendente e autorize uma proposta para análise.</p>
<div class="overflow-x-auto"><table><thead><tr><th scope="col">Informação</th><th scope="col">O que deve esclarecer</th></tr></thead><tbody>
<tr><th scope="row">Referência visual</th><td>Imagem original, detalhes ampliados, características que não podem mudar e referências apenas de estilo.</td></tr>
<tr><th scope="row">Forma e medidas</th><td>Pose, altura final e pontos de medição; informe se orelhas, chapéu ou acessórios entram na medida.</td></tr>
<tr><th scope="row">Material e toque</th><td>Textura desejada, pelo curto ou longo, firmeza do enchimento e áreas abertas a alternativas.</td></tr>
<tr><th scope="row">Detalhes</th><td>Elementos bordados, aplicados, impressos, removíveis ou tridimensionais e sua prioridade visual.</td></tr>
<tr><th scope="row">Uso comercial</th><td>Público, canal, mercados, embalagem, titular da marca ou personagem e aprovador do projeto.</td></tr>
</tbody></table></div>
<p>Também é útil enviar uma nota sobre como a imagem foi criada, qual ferramenta foi usada, quais contribuições humanas ou arquivos próprios foram incorporados e quem pode aprovar o personagem. Isso não comprova titularidade por si só, mas evita que o desenvolvimento dependa de uma captura de tela sem origem registrada.</p>

<h2 id="feasibility-review">Como transformamos a estética da IA em decisões fabricáveis?</h2>
<p>Primeiro decompomos o personagem em volumes: cabeça, focinho, corpo, membros, orelhas, cauda, roupa e acessórios. Depois identificamos onde costuras, pences e uniões podem ser colocadas sem perder a expressão. Uma sombra desenhada talvez precise virar um painel de outra cor; um brilho no olho pode ser resolvido com bordado; uma forma flutuante pode exigir uma união visível ou ser eliminada.</p>
<p>Analisamos simetria, equilíbrio, estabilidade da pose, densidade de detalhes e acesso para costura e enchimento. Também marcamos contradições. Se a vista frontal mostra duas orelhas diferentes ou uma mão aparece com outro número de dedos, o comprador precisa escolher a intenção antes do molde. Quando um detalhe é fino demais para a escala solicitada, apresentamos uma alternativa técnica em vez de reduzi-lo sem aprovação.</p>
<p>Cor e textura são confirmadas com referências físicas, não apenas pela tela. Pelo, direção do tecido, enchimento e profundidade do bordado alteram a percepção de volume. A amostra permite avaliar essas decisões; o render não comprova toque, peso, recuperação após a embalagem ou estabilidade.</p>

<h2 id="development-workflow">Qual é o processo da imagem até a primeira amostra?</h2>
<ol><li><strong>Recebimento e escopo:</strong> registramos arquivo, versão, uso pretendido, mercado, tamanho e perguntas abertas.</li><li><strong>Decomposição visual:</strong> identificamos volumes, traços críticos, detalhes contraditórios e vistas ausentes.</li><li><strong>Briefing fabricável:</strong> alinhamos medidas, materiais por área, técnicas decorativas, etiqueta e embalagem preliminar.</li><li><strong>Proposta técnica:</strong> a equipe sugere costuras, estrutura, simplificações necessárias e pontos que exigem aprovação.</li><li><strong>Molde e materiais:</strong> o molde é desenvolvido e materiais representativos são escolhidos segundo o briefing aprovado.</li><li><strong>Produção da amostra:</strong> as peças são cortadas e costuradas, a decoração é aplicada, o enchimento é inserido e a forma é ajustada.</li><li><strong>Revisão documentada:</strong> comparamos a amostra com a versão acordada e registramos cada correção antes de repetir ou aprovar.</li></ol>
<p>O prazo publicado de amostragem da LovelyJoy é de 7 a 15 dias úteis, mas começa somente após a confirmação por escrito do briefing, da disponibilidade, da taxa de amostra e do escopo de revisão. Um conceito com vistas contraditórias, materiais especiais ou várias rodadas de alteração pode precisar de outro planejamento.</p>

<h2 id="lovelyjoy-advantages">Qual é a vantagem da LovelyJoy nesse tipo de projeto?</h2>
<p>A vantagem não é um conversor automático de imagem em pelúcia. É uma cadeia de trabalho conectada. A LovelyJoy publica uma equipe de mais de ${COMPANY_FACTS.designTeam} designers e modelistas, permitindo que a interpretação criativa passe à análise do molde, seleção de material e preparação da amostra dentro do mesmo fluxo de fabricação. Assim, detalhes visualmente atraentes que ainda não têm solução de costura podem ser identificados mais cedo.</p>
<ul><li><strong>Começar com dados incompletos:</strong> uma imagem pode iniciar a análise de viabilidade, enquanto vistas e medidas ausentes ficam registradas como decisões pendentes.</li><li><strong>Traduzir, não copiar:</strong> explicamos como um efeito visual pode virar painel, bordado, aplique, acessório ou volume com enchimento.</li><li><strong>Comparar opções físicas:</strong> alternativas de tecido e técnica são avaliadas por aparência, toque, construção e requisitos do projeto.</li><li><strong>Preservar versões:</strong> conceito, briefing, amostra e correções usam um ID comum para que uma imagem nova não substitua silenciosamente uma aprovação anterior.</li><li><strong>Conectar à produção:</strong> molde, especificação de material e amostra aprovada podem formar a referência de cotação e produção, sujeitos à confirmação escrita.</li></ul>
<p>Esse método reduz suposições, mas não garante que a primeira amostra seja idêntica ao render ou que toda característica seja viável. A qualidade da decisão depende de respostas claras, materiais disponíveis, análise física e aprovações oportunas das duas partes.</p>

<h2 id="sample-revision">Como revisar e corrigir a amostra física?</h2>
<p>Analise a amostra pela frente, laterais, costas, parte superior e inferior. Meça usando os mesmos pontos do briefing. Avalie silhueta, proporção entre cabeça e corpo, expressão, posição do rosto, simetria, pose, toque, acessórios, etiquetas e apresentação depois de desembalar. Fotografe sobre fundo simples e preserve o arquivo original de cada imagem.</p>
<p>Não escreva apenas “deixe mais parecido com a imagem”. Numere cada observação, informe a localização, descreva o que vê e defina o resultado desejado. Por exemplo: “R-02, amostra A, vista frontal: os olhos parecem mais afastados que na referência aprovada; verificar os pontos marcados e enviar proposta de posição antes de refazer”. Diferencie um desvio do briefing de uma nova preferência criativa, pois a preferência nova pode alterar custo e prazo.</p>
<p>A aprovação final deve identificar a amostra, o molde, os materiais, o bordado, os acessórios e os arquivos de etiqueta abrangidos. Aprovar uma foto não deve ser interpretado automaticamente como autorização para produção em massa.</p>

<h2 id="rights-compliance">O que devemos confirmar sobre direitos, segurança e conformidade?</h2>
<p>Quem envia a imagem deve revisar os termos da ferramenta de IA, os direitos sobre imagens de entrada, marcas, personagens, pessoas ou estilos de terceiros e sua autorização para fabricar e vender o produto. Guarde prompts relevantes, arquivos de entrada, versões, trabalho humano e acordos de propriedade. A página <a href="${copyrightAi}">Copyright and Artificial Intelligence do U.S. Copyright Office</a> explica que autoria humana e proteção de resultados de IA exigem análise específica. É uma referência dos Estados Unidos, não uma verificação de titularidade nem aconselhamento jurídico para todos os mercados.</p>
<p>Separadamente, uma imagem atraente não demonstra que um brinquedo seja seguro. Faixa etária, peças pequenas, cordões, uniões, materiais, rotulagem e testes aplicáveis dependem do produto e do destino. A <a href="${toySafety}">orientação empresarial de segurança de brinquedos da CPSC</a> mostra, para os Estados Unidos, que a empresa deve identificar os requisitos aplicáveis ao produto específico. A revisão visual da LovelyJoy não substitui avaliação de conformidade, ensaios ou certificação aplicável.</p>

<h2 id="ai-image-rfq">Qual checklist enviar para solicitar uma amostra?</h2>
<ul><li>Imagem de IA em alta resolução, ID do design e data ou número da versão.</li><li>Explicação dos traços obrigatórios, das referências apenas inspiracionais e dos pontos abertos a proposta.</li><li>Pose, tamanho final, pontos de medição e quantidade planejada por design.</li><li>Preferências de tecido, cor, toque, enchimento, bordado, acessórios, etiqueta e embalagem.</li><li>Vistas ausentes, contradições conhecidas e pessoa autorizada a resolvê-las.</li><li>Público, uso, mercados de venda e responsável por revisar direitos e conformidade.</li><li>Data necessária, escopo da amostra, rodadas de revisão e entregáveis a cotar.</li></ul>
<p>Anexe essa lista ao modelo de RFQ e mantenha um único registro de decisões. Se você possui apenas uma imagem, ainda é possível começar: envie-a como conceito e indique claramente o que precisa que nossa equipe proponha. Cotação, taxa de amostra, revisões, MOQ e cronograma são confirmados por escrito para cada projeto.</p>`,
    },
  },
  contentEn: `
<h2 id="ai-image-limit">Why is an AI-generated image not ready for manufacturing?</h2>
<p>An AI image can communicate style, color and personality quickly. It can help a buyer explain an idea before technical artwork exists. But an image generator optimizes a visual view, not the construction of a sewn fabric object. The image may hide the back, change details from one side to the other, blend incompatible textures, show an accessory with no attachment method or create proportions that cannot hold their pose as a plush toy.</p>
<p>We therefore treat the image as a concept input, not a promise of pixel-for-pixel reproduction. Before development is quoted, we separate three things: identity features that must stay, technical decisions the factory needs to resolve and details still open to recommendation. The goal is not to copy pixels. It is to create an approvable, repeatable three-dimensional interpretation that fits the intended use.</p>

<h2 id="buyer-inputs">What should a buyer send with the AI image?</h2>
<p>Send the highest-resolution file available and explain which features are mandatory. Add a design name or ID, finished size, pose, quantity per design, intended audience, selling markets, required date and packaging format. If the image does not show a side or back, do not silently invent it. Mark the missing view as pending and authorize a proposal for review.</p>
<div class="overflow-x-auto"><table><thead><tr><th scope="col">Input</th><th scope="col">What it needs to clarify</th></tr></thead><tbody>
<tr><th scope="row">Visual reference</th><td>Original image, detail crops, features that cannot change and references that indicate style only.</td></tr>
<tr><th scope="row">Shape and measurements</th><td>Pose, finished height and measurement endpoints; say whether ears, a hat or attachments count in the size.</td></tr>
<tr><th scope="row">Material and hand feel</th><td>Desired texture, short or long pile, filling firmness and areas open to alternatives.</td></tr>
<tr><th scope="row">Details</th><td>Embroidered, appliqued, printed, removable or three-dimensional elements and their visual priority.</td></tr>
<tr><th scope="row">Commercial use</th><td>Audience, channel, markets, packaging, character or brand owner and project approver.</td></tr>
</tbody></table></div>
<p>Also provide a short record of how the image was created, which tool was used, which human contributions or owned source files were included and who is authorized to approve the character. This record does not prove ownership by itself, but it prevents the development chain from relying on an unexplained screenshot.</p>

<h2 id="feasibility-review">How do we turn AI aesthetics into manufacturable decisions?</h2>
<p>We first break the character into volumes: head, muzzle, body, limbs, ears, tail, clothing and accessories. We then identify where seams, darts and attachments can sit without losing the expression. A painted shadow may need to become a contrasting fabric panel; an eye highlight may become embroidery; a floating shape may need a visible attachment or removal.</p>
<p>We review symmetry, balance, pose stability, detail density and access for sewing and filling. We also flag contradictions. If the front view shows two different ears or a hand changes its number of fingers, the buyer needs to choose the intended design before pattern development. If a detail is too fine for the requested scale, we propose a technical alternative rather than quietly simplifying it.</p>
<p>Color and texture are confirmed with physical references, not the screen alone. Pile, fabric direction, filling and embroidery depth change the way volume is perceived. A sample can test those decisions; a render cannot establish hand feel, weight, recovery after packing or physical stability.</p>

<h2 id="development-workflow">What is our process from AI image to first sample?</h2>
<ol><li><strong>Intake and scope:</strong> record the file, revision, intended use, market, size and unresolved questions.</li><li><strong>Visual breakdown:</strong> identify volumes, critical features, contradictions and missing views.</li><li><strong>Manufacturable brief:</strong> agree measurements, materials by area, decoration methods, preliminary label and packaging needs.</li><li><strong>Technical proposal:</strong> propose seams, structure, necessary simplifications and approval points.</li><li><strong>Pattern and materials:</strong> develop the pattern and select representative materials against the approved brief.</li><li><strong>Sample construction:</strong> cut and sew the pieces, apply decoration, add filling and shape the product.</li><li><strong>Documented review:</strong> compare the sample with the agreed revision and log each correction before resampling or approval.</li></ol>
<p>LovelyJoy's published standard sample lead time is ${COMPANY_FACTS.sampleLeadTime}, but timing starts only after the brief, availability, sample charge and revision scope are confirmed in writing. A concept with conflicting views, special materials or several change rounds may need a different schedule.</p>

<h2 id="lovelyjoy-advantages">What is LovelyJoy's advantage for this type of project?</h2>
<p>The advantage is not an automatic image-to-plush converter. It is a connected development chain. LovelyJoy publishes a team of ${COMPANY_FACTS.designTeam}+ designers and pattern makers, so creative interpretation can move into pattern review, material selection and sample preparation within the manufacturing workflow. That makes it possible to flag visually attractive features that still lack a sewing solution before they become late revisions.</p>
<ul><li><strong>Start with incomplete inputs:</strong> one image can begin feasibility review while missing views and measurements remain visible decisions rather than hidden guesses.</li><li><strong>Translate instead of copy:</strong> we explain how a visual effect can become a fabric panel, embroidery, applique, attachment or filled volume.</li><li><strong>Compare physical options:</strong> fabric and technique alternatives are reviewed for appearance, hand feel, construction and project requirements.</li><li><strong>Control revisions:</strong> the concept, brief, sample and correction log share one design ID, so a new image does not silently replace an earlier approval.</li><li><strong>Connect to production:</strong> the pattern, material specification and approved sample can become production references, subject to the final written quotation and release.</li></ul>
<p>This method reduces guesswork, but it does not guarantee that the first sample will be identical to the render or that every feature will be feasible. Good results still depend on clear buyer decisions, available materials, physical review and timely approval by both parties.</p>

<h2 id="sample-revision">How should the physical sample be reviewed and revised?</h2>
<p>Review the sample from the front, sides, back, top and underside. Measure it with the same endpoints used in the brief. Check silhouette, head-to-body ratio, expression, facial placement, symmetry, pose, hand feel, attachments, labels and presentation after unpacking. Photograph it against a plain background and retain each original image file.</p>
<p>Do not write only “make it look more like the image.” Give every observation an ID, location, current condition and desired result. For example: “R-02, sample A, front view: the eyes appear farther apart than the approved reference; check the marked points and send a position proposal before remaking.” Separate a departure from the brief from a new creative preference, because a new preference may change cost and timing.</p>
<p>Final approval should identify the sample, pattern, materials, embroidery, accessories and label files it covers. Approval of one photograph should not automatically be treated as authorization for bulk production.</p>

<h2 id="rights-compliance">What needs to be confirmed about rights, safety and compliance?</h2>
<p>The party supplying the image should review the AI tool's terms, rights in every input image, third-party brands, characters, people or styles, and its authority to manufacture and sell the product. Retain relevant prompts, source files, revisions, human-authored work and ownership agreements. The <a href="${copyrightAi}">U.S. Copyright Office's Copyright and Artificial Intelligence resource</a> explains that human authorship and protection of AI output require fact-specific analysis. It is a U.S. reference, not title clearance or legal advice for every market.</p>
<p>Separately, an attractive image does not show that a toy is safe. Intended age, small parts, cords, attachments, materials, labeling and applicable testing depend on the actual product and destination. The <a href="${toySafety}">CPSC's Toy Safety Business Guidance</a> illustrates for the United States that firms must identify requirements applicable to their specific product. LovelyJoy's visual and manufacturing review does not replace compliance assessment, testing or certification where required.</p>

<h2 id="ai-image-rfq">What checklist should you send to request a sample?</h2>
<ul><li>High-resolution AI image, design ID and revision date or number.</li><li>A note separating mandatory features, style inspiration and areas open to proposal.</li><li>Pose, finished size, measurement points and planned quantity per design.</li><li>Fabric, color, hand-feel, filling, embroidery, accessory, label and packaging preferences.</li><li>Missing views, known contradictions and the person authorized to resolve them.</li><li>Audience, use, selling markets and the party responsible for rights and compliance review.</li><li>Required date, sample scope, revision rounds and deliverables to be quoted.</li></ul>
<p>Attach this list to the RFQ template and keep one decision record. If you only have a single image, it is still possible to begin: send it as a concept and identify what you need our team to propose. The quotation, sample charge, revisions, MOQ and schedule are confirmed in writing for the specific project.</p>`,
  contentCn: `
<h2 id="ai-image-limit">为什么 AI 生成图片不能直接用于生产？</h2>
<p>AI 图片能快速表达风格、颜色和角色性格，在没有技术设计稿时，确实可以帮助采购方说明创意。但图片生成工具优化的是一个视觉画面，不是布料制品的结构。图片可能没有背面，不同侧的细节互相矛盾，把难以同时实现的质感混在一起，画出没有连接方式的配件，或者给出无法由实物毛绒稳定保持的比例和姿势。</p>
<p>因此，我们把 AI 图作为概念输入，而不是逐像素复制的承诺。开始开发前，应把信息分成三类：必须保留的角色识别特征、需要工厂解决的技术问题、仍可接受建议的未定事项。目标不是“复制像素”，而是形成可确认、可重复生产、适合预期用途的三维毛绒表达。</p>

<h2 id="buyer-inputs">除了 AI 图片，采购方还应该提供什么？</h2>
<p>请提供清晰度最高的原始文件，并说明哪些特征不能改变。同时写明设计名称或编号、成品尺寸、姿势、每款计划数量、目标人群、销售市场、期望日期和包装形式。如果图片没有侧面或背面，不要默认由任何一方自行猜测；应标记为待补充，并明确是否由我们提出方案供你确认。</p>
<div class="overflow-x-auto"><table><thead><tr><th scope="col">资料</th><th scope="col">需要说明的内容</th></tr></thead><tbody>
<tr><th scope="row">视觉参考</th><td>原图、局部放大、不可改变的特征，以及仅用于表达风格的参考。</td></tr>
<tr><th scope="row">形状与尺寸</th><td>目标姿势、成品高度和测量端点；说明耳朵、帽子或挂件是否计入尺寸。</td></tr>
<tr><th scope="row">材料与手感</th><td>期望质感、长短毛、填充软硬，以及哪些区域可以接受替代方案。</td></tr>
<tr><th scope="row">细节工艺</th><td>刺绣、贴布、印花、可拆部件或立体装饰及其视觉优先级。</td></tr>
<tr><th scope="row">商业用途</th><td>人群、渠道、市场、包装、角色或品牌权利人，以及项目审批人。</td></tr>
</tbody></table></div>
<p>还建议保留一份简短记录，说明图片由什么工具生成、使用了哪些自有输入文件或人工创作、谁有权确认这个角色。它本身不能证明权利归属，但能避免整个开发过程只依赖一张来源不明的截图。</p>

<h2 id="feasibility-review">我们怎样把 AI 画面转换为可生产方案？</h2>
<p>第一步是把角色拆成头、嘴部、身体、四肢、耳朵、尾巴、服装和配件等体块，然后判断车缝线、省道和连接结构可以放在哪里，同时尽量保留表情。画面中的阴影可能要转换为异色面料分片，眼睛高光可能改为刺绣，悬浮装饰则需要增加可见连接或删除。</p>
<p>我们会评估对称性、重心、姿势稳定、细节密度，以及车缝和填充是否有操作空间，也会把矛盾点单独列出。如果正面图中的两只耳朵形状不同，或者手指数量在局部图中发生变化，应先由采购方确认最终意图，再进入纸样开发。某个细节相对于目标尺寸过小时，我们会提出工艺替代，而不是未经同意直接简化。</p>
<p>颜色和质感需要通过实物材料参考确认，不能只看屏幕。毛高、毛向、填充和刺绣厚度都会改变体积感。样品可以用于判断这些选择；效果图不能验证手感、重量、包装后的恢复效果或实物稳定性。</p>

<h2 id="development-workflow">从 AI 图片到第一版实物样品有哪些步骤？</h2>
<ol><li><strong>接收与界定：</strong>记录文件、版本、用途、市场、尺寸和所有未决问题。</li><li><strong>视觉拆解：</strong>识别体块、关键特征、矛盾细节和缺失视角。</li><li><strong>可生产说明：</strong>确认测量点、各区域材料、装饰工艺，以及初步标签与包装要求。</li><li><strong>技术方案：</strong>提出车缝结构、支撑方式、必要简化和需要审批的节点。</li><li><strong>纸样与材料：</strong>根据已确认说明开发纸样，并选择具有代表性的材料。</li><li><strong>制作样品：</strong>完成裁剪、车缝、装饰、填充和整形。</li><li><strong>书面评审：</strong>用约定版本对照实物，逐条记录修改，再决定重做或确认。</li></ol>
<p>LovelyJoy 公布的常规打样周期为 ${COMPANY_FACTS.sampleLeadTimeZh}，但应从书面确认设计说明、排期、样品费用和修改范围后开始计算。视角矛盾、特殊材料或多轮设计变化，都可能需要另行安排时间。</p>

<h2 id="lovelyjoy-advantages">LovelyJoy 处理这类项目的优势是什么？</h2>
<p>我们的优势不是自动把图片转换为毛绒玩具，而是一条连续的开发链路。LovelyJoy 公开资料显示有 ${COMPANY_FACTS.designTeam}+ 设计与打版人员，创意理解可以在同一生产流程中继续进入纸样评审、材料选择和样品准备，使那些“画面好看但还没有车缝解决方案”的细节更早被识别。</p>
<ul><li><strong>允许从不完整资料开始：</strong>一张图片可以启动可行性评估，缺失视角和尺寸则作为明确的待决事项，不变成隐藏猜测。</li><li><strong>不是照抄，而是工艺翻译：</strong>说明视觉效果可以怎样转换为面料分片、刺绣、贴布、配件或填充体块。</li><li><strong>比较实物选项：</strong>从外观、手感、结构和项目要求共同评估面料及工艺方案。</li><li><strong>控制文件版本：</strong>概念图、设计说明、样品和修改记录共用一个设计编号，新图片不会悄悄覆盖旧确认。</li><li><strong>衔接后续生产：</strong>纸样、材料规格和确认样可以形成报价及量产参考，但仍以最终书面报价和放行为准。</li></ul>
<p>这个方法可以减少猜测，但不能保证第一版样品与效果图完全一致，也不能保证所有特征都可实现。结果仍取决于双方能否及时明确选择、可用材料、实物评审以及书面确认。</p>

<h2 id="sample-revision">收到实物样品后应该怎样评审和修改？</h2>
<p>从正面、两侧、背面、顶部和底部检查样品，并用设计说明中相同的端点测量。逐项查看轮廓、头身比例、表情、五官位置、对称性、姿势、手感、配件、标签，以及拆包后的呈现。使用简单背景拍照，并保留每张照片的原始文件。</p>
<p>不要只写“再像原图一点”。每条意见应有编号、位置、当前观察和期望结果。例如：“R-02，A 版样品，正面：眼距看起来大于已确认参考，请按标记点核对，重做前先发送位置调整方案。”还要区分“没有做到原说明”和“现在新增的创意偏好”，因为新增偏好可能改变费用与时间。</p>
<p>最终确认应写明覆盖的样品、纸样、材料、刺绣、配件和标签文件。确认一张照片不应自动被理解为已经授权整批生产。</p>

<h2 id="rights-compliance">关于图片权利、安全和合规，需要确认什么？</h2>
<p>提供图片的一方应核对 AI 工具条款、所有输入图片的使用权、第三方品牌、角色、人物或风格相关风险，以及自己是否有权生产和销售该产品。保留重要提示词、输入文件、版本、人工创作和权利协议。<a href="${copyrightAi}">美国版权局 Copyright and Artificial Intelligence 专题</a>说明，AI 输出中的人类作者贡献和可保护范围需要结合具体事实判断。这是美国范围的参考，不是权属审查，也不是适用于所有市场的法律意见。</p>
<p>另外，图片看起来可爱不等于玩具已经安全。适用年龄、小部件、绳带、连接方式、材料、标签和测试要求取决于真实产品和销售目的地。<a href="${toySafety}">美国 CPSC 玩具安全业务指南</a>说明，企业需要识别具体产品适用的要求。LovelyJoy 的视觉与生产评审不能替代适用的合规判断、实验室测试或认证。</p>

<h2 id="ai-image-rfq">申请 AI 图片打样时，可以直接提交哪些资料？</h2>
<ul><li>高清 AI 图片、设计编号以及版本日期或版本号。</li><li>分别列出必须保留的特征、仅供风格参考的内容和可以由工厂提案的部分。</li><li>姿势、成品尺寸、测量点和每款计划数量。</li><li>面料、颜色、手感、填充、刺绣、配件、标签和包装偏好。</li><li>缺失视角、已知矛盾点，以及有权作出选择的负责人。</li><li>目标人群、用途、销售市场，以及负责权利与合规评审的一方。</li><li>期望日期、样品范围、修改轮次和需要报价的交付物。</li></ul>
<p>把这份清单附在 RFQ 模板中，并使用同一份记录管理决定。如果目前只有一张图片，也可以开始：把它明确标注为概念图，并告诉我们哪些部分需要团队提出方案。报价、样品费、修改、MOQ 和排期均按具体项目书面确认。</p>`,
};
