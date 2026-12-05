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
    <p>Eliminamos todos tus datos personales al finalizar el seguimiento, cuando dejamos de estar en contacto.</p>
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

export const patientPrivacyCaHtml = `<article lang="ca" data-water-page-tone="mist" class="prose-blog mx-auto max-w-[46rem] px-6 pt-28 pb-16 md:px-8 md:pt-36 md:pb-24">
    <header class="border-b border-current/20 pb-6 text-center">
      <h1 class="font-display-serif text-[clamp(2.375rem,5vw,3.75rem)] leading-[1.1] text-balance">Política de privacitat</h1>
    </header>

    <h2>1. El nostre compromís amb tu</h2>
    <p>A Eima Salut sabem que la informació sobre la teva salut és especialment personal. Per això, ens comprometem a tractar-la amb <strong>responsabilitat, confidencialitat i respecte</strong>.</p>

    <h2>2. Qui és responsable de les teves dades?</h2>
    <ul>
      <li><strong>Responsables del tractament:</strong> Jaume Sansó Servera i Miquel Galmés Vives.</li>
      <li><strong>Domicili professional:</strong> Actualment, sense domicili professional.</li>
      <li><strong>Correu electrònic:</strong> <a href="mailto:${site.email}">${site.email}</a>.</li>
      <li><strong>WhatsApp:</strong> ${privacyWhatsAppLinks}.</li>
    </ul>

    <h2>3. Quina informació recollim?</h2>
    <p>Recollim la informació necessària per conèixer-te i oferir-te un acompanyament personalitzat:</p>
    <ul>
      <li>Dades identificatives i de contacte.</li>
      <li>Informació sobre el teu <strong>estat de salut, diagnòstic i tractaments</strong>.</li>
      <li>Informes mèdics i documentació sanitària.</li>
      <li>Valoracions físiques i registres d’exercici.</li>
      <li>Informació sobre la teva evolució, les teves necessitats i la teva experiència durant el programa.</li>
    </ul>

    <h2>4. Per a què utilitzam les teves dades?</h2>
    <p>Utilitzam la teva informació per:</p>
    <ul>
      <li>Preparar i fer la teva valoració inicial.</li>
      <li>Dissenyar i adaptar el teu programa d’exercici.</li>
      <li>Fer el seguiment de la teva evolució.</li>
      <li>Comunicar-nos amb tu i resoldre els teus dubtes.</li>
      <li>Elaborar informes sobre el teu progrés.</li>
      <li>Gestionar la prestació del servei i complir les nostres obligacions legals.</li>
    </ul>
    <p>També podrem utilitzar <strong>informació degudament anonimitzada</strong> per avaluar els resultats i millorar els nostres programes.</p>

    <h2>5. Què ens permet tractar les teves dades?</h2>
    <p>El tractament de les teves dades es fonamenta, segons la finalitat, en la prestació del servei sol·licitat, el compliment de les nostres obligacions legals i la prestació d’assistència sanitària per professionals subjectes al secret professional.</p>
    <p>Aquestes bases jurídiques corresponen als <a href="https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX%3A32016R0679#art_6">articles 6.1.b i 6.1.c</a> i a l’<a href="https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX%3A32016R0679#art_9">article 9.2.h</a> del Reglament general de protecció de dades, quan siguin aplicables.</p>
    <p>Quan una finalitat requereixi el teu <strong>consentiment específic</strong>, te’l demanarem per separat.</p>

    <h2>6. Qui pot accedir a la teva informació?</h2>
    <p>Jaume Sansó Servera i Miquel Galmés Vives accedeixen a la informació necessària per prestar-te el servei.</p>
    <p>Utilitzam serveis de <strong>missatgeria i emmagatzematge al núvol</strong> per comunicar-nos amb tu i gestionar la documentació. També podem utilitzar eines digitals per planificar l’exercici i facilitar el seguiment.</p>
    <p><strong>No venem les teves dades personals.</strong></p>
    <p>Si cal coordinar la teva atenció amb el teu equip d’oncologia, només compartirem la informació imprescindible quan hi hagi una base jurídica adequada.</p>

    <h2>7. Ús d’intel·ligència artificial</h2>
    <p>Les eines d’intel·ligència artificial poden ajudar els nostres professionals en tasques d’anàlisi, organització i elaboració de documentació.</p>
    <p>El tractament de dades personals amb aquestes eines s’ha de fer únicament en entorns prèviament avaluats i autoritzats per a aquesta finalitat.</p>
    <p>Les decisions sobre la teva salut i el teu programa d’exercici seran <strong>revisades i validades per un professional sanitari</strong>.</p>

    <h2>8. Testimonis, imatges i enregistraments</h2>
    <p>La teva experiència ens ajuda a entendre què podem millorar i a oferir un acompanyament millor als nostres pacients.</p>
    <p>Si volem publicar algun testimoni, imatge, vídeo o experiència personal teva, et demanarem prèviament una <strong>autorització específica</strong>.</p>
    <p>Pots rebutjar o retirar aquesta autorització sense que afecti el servei que reps.</p>

    <h2>9. Durant quant de temps conservam les teves dades?</h2>
    <p>Cada període de servei dura <strong>tres mesos</strong>. Si decideixes no renovar, el servei acaba al final del període contractat.</p>
    <p>Eliminam totes les teves dades personals quan acaba el seguiment i deixam d’estar en contacte.</p>
    <p>La conservació de la documentació clínica es regeix per l’<a href="https://www.boe.es/buscar/act.php?id=BOE-A-2002-22188#a17">article 17 de la Llei 41/2002</a>, quan és aplicable.</p>

    <h2>10. Quins drets tens?</h2>
    <p>Pots sol·licitar l’<strong>accés, la rectificació, la supressió, la limitació, l’oposició o la portabilitat</strong> de les teves dades, quan correspongui legalment.</p>
    <p>També pots retirar els consentiments que hagis donat.</p>
    <p>Per exercir els teus drets o resoldre qualsevol dubte sobre la teva privacitat, pots contactar amb nosaltres per:</p>
    <ul>
      <li>Correu electrònic: <a href="mailto:${site.email}">${site.email}</a>.</li>
      <li>WhatsApp: ${privacyWhatsAppLinks}.</li>
    </ul>
    <p>També pots presentar una reclamació davant l’Agència Espanyola de Protecció de Dades (<a href="https://www.aepd.es/">www.aepd.es</a>).</p>

    <h2>11. Actualitzacions d’aquesta política</h2>
    <p>Podrem actualitzar aquesta política per adaptar-la a canvis normatius, tecnològics o relacionats amb els nostres serveis.</p>
    <p><strong>Darrera actualització:</strong> <time datetime="2026-12-05">5 de desembre de 2026</time>.</p>
  </article>`;

export const patientPrivacyEnHtml = `<article lang="en" data-water-page-tone="mist" class="prose-blog mx-auto max-w-[46rem] px-6 pt-28 pb-16 md:px-8 md:pt-36 md:pb-24">
    <header class="border-b border-current/20 pb-6 text-center">
      <h1 class="font-display-serif text-[clamp(2.375rem,5vw,3.75rem)] leading-[1.1] text-balance">Privacy policy</h1>
    </header>

    <h2>1. Our commitment to you</h2>
    <p>At Eima Salut, we know that information about your health is especially personal. We are committed to treating it with <strong>care, confidentiality and respect</strong>.</p>

    <h2>2. Who is responsible for your data?</h2>
    <ul>
      <li><strong>Data controllers:</strong> Jaume Sansó Servera and Miquel Galmés Vives.</li>
      <li><strong>Professional address:</strong> We currently have no professional address.</li>
      <li><strong>Email:</strong> <a href="mailto:${site.email}">${site.email}</a>.</li>
      <li><strong>WhatsApp:</strong> ${privacyWhatsAppLinks.replace(' o ', ' or ')}.</li>
    </ul>

    <h2>3. What information do we collect?</h2>
    <p>We collect the information needed to understand your circumstances and provide personalised support:</p>
    <ul>
      <li>Identification and contact details.</li>
      <li>Information about your <strong>health, diagnosis and treatments</strong>.</li>
      <li>Medical reports and healthcare records.</li>
      <li>Physical assessments and exercise records.</li>
      <li>Information about your progress, needs and experience during the programme.</li>
    </ul>

    <h2>4. What do we use your data for?</h2>
    <p>We use your information to:</p>
    <ul>
      <li>Prepare and carry out your initial assessment.</li>
      <li>Design and adapt your exercise programme.</li>
      <li>Monitor your progress.</li>
      <li>Communicate with you and answer your questions.</li>
      <li>Prepare reports on your progress.</li>
      <li>Manage the delivery of the service and comply with our legal obligations.</li>
    </ul>
    <p>We may also use <strong>properly anonymised information</strong> to evaluate outcomes and improve our programmes.</p>

    <h2>5. What allows us to process your data?</h2>
    <p>Depending on the purpose, we process your data to provide the requested service, comply with our legal obligations and provide healthcare through professionals bound by professional confidentiality.</p>
    <p>These legal grounds correspond to <a href="https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A32016R0679#art_6">Articles 6(1)(b) and 6(1)(c)</a> and <a href="https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A32016R0679#art_9">Article 9(2)(h)</a> of the General Data Protection Regulation, where applicable.</p>
    <p>If a purpose requires your <strong>specific consent</strong>, we will ask for it separately.</p>

    <h2>6. Who can access your information?</h2>
    <p>Jaume Sansó Servera and Miquel Galmés Vives access the information they need to provide the service.</p>
    <p>We use <strong>messaging and cloud storage</strong> services to communicate with you and manage documentation. We may also use digital tools to plan exercise and support follow-up.</p>
    <p><strong>We do not sell your personal data.</strong></p>
    <p>If we need to coordinate your care with your oncology team, we will only share essential information where there is an appropriate legal basis.</p>

    <h2>7. Use of artificial intelligence</h2>
    <p>Artificial intelligence tools may help our professionals analyse and organise information and prepare documentation.</p>
    <p>These tools may only process personal data in environments that have been assessed and approved for that purpose.</p>
    <p>Decisions about your health and exercise programme will be <strong>reviewed and approved by a healthcare professional</strong>.</p>

    <h2>8. Testimonials, images and recordings</h2>
    <p>Your experience helps us understand what we can improve and offer better support to our patients.</p>
    <p>If we wish to publish a testimonial, image, video or personal account from you, we will ask for your <strong>specific permission</strong> beforehand.</p>
    <p>You can refuse or withdraw permission without affecting the service you receive.</p>

    <h2>9. How long do we keep your data?</h2>
    <p>Each service period lasts <strong>three months</strong>. If you decide not to renew, the service ends when the contracted period expires.</p>
    <p>We delete all your personal data once follow-up ends and we are no longer in contact.</p>
    <p>Retention of clinical records is governed by <a href="https://www.boe.es/buscar/act.php?id=BOE-A-2002-22188#a17">Article 17 of Spanish Law 41/2002</a>, where applicable.</p>

    <h2>10. What are your rights?</h2>
    <p>You may request <strong>access, rectification, erasure, restriction or portability</strong> of your data, or <strong>object</strong> to its processing, where legally applicable.</p>
    <p>You can also withdraw any consent you have given.</p>
    <p>To exercise your rights or ask a question about your privacy, you can contact us by:</p>
    <ul>
      <li>Email: <a href="mailto:${site.email}">${site.email}</a>.</li>
      <li>WhatsApp: ${privacyWhatsAppLinks.replace(' o ', ' or ')}.</li>
    </ul>
    <p>You can also lodge a complaint with the Spanish Data Protection Agency (<a href="https://www.aepd.es/">www.aepd.es</a>).</p>

    <h2>11. Updates to this policy</h2>
    <p>We may update this policy to reflect regulatory or technological changes, or changes to our services.</p>
    <p><strong>Last updated:</strong> <time datetime="2026-12-05">5 December 2026</time>.</p>
  </article>`;
