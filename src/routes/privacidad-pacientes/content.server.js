import { site } from '$lib/site';

export const patientPrivacyHtml = `<article lang="es" data-water-page-tone="mist" class="prose-blog mx-auto max-w-[46rem] px-6 pt-28 pb-16 md:px-8 md:pt-36 md:pb-24">
    <header class="border-b border-current/20 pb-6">
      <div class="mb-4 text-sm">Eima Salut <span aria-hidden="true">·</span> Borrador para revisión</div>
      <h1 class="font-display-serif text-[clamp(2.375rem,5vw,3.75rem)] leading-[1.1] text-balance">Política de <em>privacidad de pacientes</em></h1>
    </header>

    <h2>1. Nuestro compromiso contigo</h2>
    <p>En Eima Salut sabemos que la información relacionada con tu salud es especialmente personal. Por eso, nos comprometemos a tratarla con responsabilidad, confidencialidad y respeto.</p>

    <h2>2. ¿Quién es responsable de tus datos?</h2>
    <ul>
      <li><strong>Responsable del tratamiento:</strong> [Identidad legal del responsable o corresponsables].</li>
      <li><strong>Domicilio profesional:</strong> [Pendiente de completar].</li>
      <li><strong>Correo electrónico:</strong> <a href="mailto:${site.email}">${site.email}</a>.</li>
      <li><strong>WhatsApp:</strong> <a href="https://wa.me/${site.whatsappNumber}">[Número de contacto]</a>.</li>
    </ul>

    <h2>3. ¿Qué información recogemos?</h2>
    <p>Recogemos la información necesaria para conocerte y ofrecerte un acompañamiento personalizado:</p>
    <ul>
      <li>Datos identificativos y de contacto.</li>
      <li>Información sobre tu estado de salud, diagnóstico y tratamientos.</li>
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
    <p>También podremos utilizar información debidamente anonimizada para evaluar los resultados y mejorar nuestros programas.</p>

    <h2>5. ¿Qué nos permite tratar tus datos?</h2>
    <p>El tratamiento de tus datos se fundamenta, según su finalidad, en la prestación del servicio solicitado, el cumplimiento de nuestras obligaciones legales y la prestación de asistencia sanitaria por profesionales sujetos al secreto profesional.</p>
    <p>Estas bases jurídicas se corresponden con los artículos 6.1.b, 6.1.c y 9.2.h del Reglamento General de Protección de Datos, cuando resulten aplicables.</p>
    <p>Cuando una finalidad requiera tu consentimiento específico, te lo solicitaremos de forma independiente.</p>

    <h2>6. ¿Quién puede acceder a tu información?</h2>
    <p>El acceso a tu información estará limitado a los profesionales y proveedores autorizados que necesiten tratarla para prestar el servicio.</p>
    <p>Podemos utilizar herramientas digitales para gestionar la documentación, planificar el ejercicio y facilitar el seguimiento y la comunicación contigo.</p>
    <p>No vendemos tus datos personales.</p>
    <p>Las comunicaciones a otros profesionales sanitarios se realizarán únicamente cuando exista una base jurídica adecuada y sean necesarias para la finalidad correspondiente.</p>
    <p>[Completar información sobre proveedores, destinatarios y posibles transferencias internacionales de datos].</p>

    <h2>7. Uso de inteligencia artificial</h2>
    <p>Las herramientas de inteligencia artificial pueden servir como apoyo a nuestros profesionales en tareas de análisis, organización y elaboración de documentación.</p>
    <p>El tratamiento de datos personales mediante estas herramientas deberá realizarse únicamente en entornos que hayan sido previamente evaluados y autorizados para dicha finalidad.</p>
    <p>Las decisiones relacionadas con tu salud y tu programa de ejercicio serán revisadas y validadas por un profesional sanitario.</p>

    <h2>8. Testimonios, imágenes y grabaciones</h2>
    <p>Tu experiencia nos ayuda a comprender qué podemos mejorar y ofrecer un mejor acompañamiento a nuestros pacientes.</p>
    <p>Si queremos publicar algún testimonio, imagen, vídeo o experiencia personal tuya, te solicitaremos previamente una autorización específica.</p>
    <p>Puedes rechazar o retirar dicha autorización sin que ello afecte al servicio que recibes.</p>

    <h2>9. ¿Durante cuánto tiempo conservamos tus datos?</h2>
    <p>Conservaremos tus datos durante el tiempo necesario para prestar el servicio y cumplir las obligaciones legales y sanitarias aplicables.</p>
    <p>La documentación clínica se conservará durante los plazos exigidos por la normativa vigente.</p>
    <p>[Completar los plazos aplicables a cada categoría de información].</p>

    <h2>10. ¿Cuáles son tus derechos?</h2>
    <p>Puedes solicitar el acceso, rectificación, supresión, limitación, oposición o portabilidad de tus datos, cuando corresponda legalmente.</p>
    <p>También puedes retirar los consentimientos que hayas otorgado.</p>
    <p>Para ejercer tus derechos o resolver cualquier duda sobre tu privacidad, puedes contactar con nosotros mediante:</p>
    <ul>
      <li>Correo electrónico: <a href="mailto:${site.email}">${site.email}</a>.</li>
      <li>WhatsApp: <a href="https://wa.me/${site.whatsappNumber}">[Número de contacto]</a>.</li>
    </ul>
    <p>Asimismo, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es/">www.aepd.es</a>).</p>

    <h2>11. Actualizaciones de esta política</h2>
    <p>Podremos actualizar esta política para adaptarla a cambios normativos, tecnológicos o relacionados con nuestros servicios.</p>
    <p>Última actualización: [Fecha de aprobación].</p>
  </article>`;
