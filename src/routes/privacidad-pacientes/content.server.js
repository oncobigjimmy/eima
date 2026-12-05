import { site } from '$lib/site';

const privacyWhatsAppLinks = '<a href="https://wa.me/34694272427">+34 694 27 24 27</a>' +
  ` o <a href="https://wa.me/${site.whatsappNumber}">${site.phone}</a>`;

export const patientPrivacyHtml = `<article lang="es" data-water-page-tone="mist" class="prose-blog mx-auto max-w-[46rem] px-6 pt-28 pb-16 md:px-8 md:pt-36 md:pb-24">
    <header class="border-b border-current/20 pb-6 text-center">
      <h1 class="font-display-serif text-[clamp(2.375rem,5vw,3.75rem)] leading-[1.1] text-balance">Política de privacidad</h1>
    </header>

    <h2>1. Nuestro compromiso contigo</h2>
    <p>En Eima Salut sabemos que la información relacionada con tu salud es especialmente personal. Por eso, nos comprometemos a tratarla con <strong>responsabilidad, confidencialidad y respeto</strong>.</p>

    <h2>2. ¿Quién es responsable de tus datos?</h2>
    <ul>
      <li><strong>Responsables del tratamiento:</strong> Jaume Sansó Servera y Miquel Galmés Vives.</li>
      <li><strong>Domicilio profesional:</strong> Actualmente sin domicilio profesional.</li>
      <li><strong>Correo electrónico:</strong> <a href="mailto:${site.email}">${site.email}</a>.</li>
      <li><strong>WhatsApp:</strong> ${privacyWhatsAppLinks}.</li>
    </ul>

    <h2>3. ¿Qué información recogemos?</h2>
    <p>Recogemos la información necesaria para conocerte y ofrecerte un acompañamiento personalizado:</p>
    <ul>
      <li>Datos identificativos y de contacto.</li>
      <li>Información sobre tu <strong>estado de salud, diagnóstico y tratamientos</strong>.</li>
      <li>Informes médicos y documentación sanitaria.</li>
      <li>Valoraciones físicas y registros de ejercicio.</li>
      <li>Información sobre tu evolución, necesidades y experiencia durante el programa.</li>
    </ul>

    <h2>4. ¿Para qué utilizamos tus datos?</h2>
    <p>Utilizamos tu información para:</p>
    <ul>
      <li>Preparar y realizar tu valoración inicial.</li>
      <li>Diseñar y adaptar tu programa de ejercicio.</li>
      <li>Realizar el seguimiento de tu evolución.</li>
      <li>Comunicarnos contigo y resolver tus dudas.</li>
      <li>Elaborar informes relacionados con tu progreso.</li>
      <li>Gestionar la prestación del servicio y cumplir nuestras obligaciones legales.</li>
    </ul>
    <p>También podremos utilizar <strong>información debidamente anonimizada</strong> para evaluar los resultados y mejorar nuestros programas.</p>

    <h2>5. ¿Qué nos permite tratar tus datos?</h2>
    <p>El tratamiento de tus datos se fundamenta, según su finalidad, en la prestación del servicio solicitado, el cumplimiento de nuestras obligaciones legales y la prestación de asistencia sanitaria por profesionales sujetos al secreto profesional.</p>
    <p>Estas bases jurídicas se corresponden con los <a href="https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX%3A32016R0679#art_6">artículos 6.1.b y 6.1.c</a> y el <a href="https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX%3A32016R0679#art_9">artículo 9.2.h</a> del Reglamento General de Protección de Datos, cuando resulten aplicables.</p>
    <p>Cuando una finalidad requiera tu <strong>consentimiento específico</strong>, te lo solicitaremos de forma independiente.</p>

    <h2>6. ¿Quién puede acceder a tu información?</h2>
    <p>Jaume Sansó Servera y Miquel Galmés Vives acceden a la información necesaria para prestarte el servicio.</p>
    <p>Utilizamos servicios de <strong>mensajería y almacenamiento en la nube</strong> para comunicarnos contigo y gestionar la documentación. También podemos utilizar herramientas digitales para planificar el ejercicio y facilitar el seguimiento.</p>
    <p><strong>No vendemos tus datos personales.</strong></p>
    <p>Si es necesario coordinar tu atención con tu equipo de oncología, solo compartiremos la información imprescindible cuando exista una base jurídica adecuada.</p>

    <h2>7. Uso de inteligencia artificial</h2>
    <p>Las herramientas de inteligencia artificial pueden servir como apoyo a nuestros profesionales en tareas de análisis, organización y elaboración de documentación.</p>
    <p>El tratamiento de datos personales mediante estas herramientas deberá realizarse únicamente en entornos que hayan sido previamente evaluados y autorizados para dicha finalidad.</p>
    <p>Las decisiones relacionadas con tu salud y tu programa de ejercicio serán <strong>revisadas y validadas por un profesional sanitario</strong>.</p>

    <h2>8. Testimonios, imágenes y grabaciones</h2>
    <p>Tu experiencia nos ayuda a comprender qué podemos mejorar y ofrecer un mejor acompañamiento a nuestros pacientes.</p>
    <p>Si queremos publicar algún testimonio, imagen, vídeo o experiencia personal tuya, te solicitaremos previamente una <strong>autorización específica</strong>.</p>
    <p>Puedes rechazar o retirar dicha autorización sin que ello afecte al servicio que recibes.</p>

    <h2>9. ¿Durante cuánto tiempo conservamos tus datos?</h2>
    <p>Cada periodo de servicio dura <strong>tres meses</strong>. Si decides no renovar, el servicio finaliza al término del periodo contratado.</p>
    <p>Actualmente eliminamos los datos al finalizar el seguimiento, cuando dejamos de estar en contacto.</p>
    <p>La conservación de la documentación clínica está sujeta al <a href="https://www.boe.es/buscar/act.php?id=BOE-A-2002-22188#a17">artículo 17 de la Ley 41/2002</a>, cuando resulte aplicable.</p>

    <h2>10. ¿Cuáles son tus derechos?</h2>
    <p>Puedes solicitar el <strong>acceso, rectificación, supresión, limitación, oposición o portabilidad</strong> de tus datos, cuando corresponda legalmente.</p>
    <p>También puedes retirar los consentimientos que hayas otorgado.</p>
    <p>Para ejercer tus derechos o resolver cualquier duda sobre tu privacidad, puedes contactar con nosotros mediante:</p>
    <ul>
      <li>Correo electrónico: <a href="mailto:${site.email}">${site.email}</a>.</li>
      <li>WhatsApp: ${privacyWhatsAppLinks}.</li>
    </ul>
    <p>Asimismo, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es/">www.aepd.es</a>).</p>

    <h2>11. Actualizaciones de esta política</h2>
    <p>Podremos actualizar esta política para adaptarla a cambios normativos, tecnológicos o relacionados con nuestros servicios.</p>
    <p><strong>Última actualización:</strong> <time datetime="2026-12-05">5 de diciembre de 2026</time>.</p>
  </article>`;
