document.addEventListener('DOMContentLoaded', () => {

  // --- BANCO DE IMAGENS ---
  const GALLERY_DB = {
    'main_engine': [
      { src: 'img/galeria/main engine overhaul.webp', title: { pt: 'Overhaul Motor Principal', en: 'Main Engine Overhaul' } },
      { src: 'img/galeria/main engine overhaul 2.webp', title: { pt: 'Inspeção Interna', en: 'Internal Inspection' } },
      { src: 'img/galeria/main engine overhaul 3.webp', title: { pt: 'Brunimento de Camisa', en: 'Liner Honing' } },
      { src: 'img/galeria/main engine overhaul 4.webp', title: { pt: 'Usinagem in-situ', en: 'In-situ Machining' } },
      { src: 'img/galeria/main engine overhaul 5.webp', title: { pt: 'Acesso ao Carter', en: 'Crankcase Access' } },
      { src: 'img/galeria/main engine overhaul 6.webp', title: { pt: 'Manutenção de Pistão', en: 'Piston Maintenance' } },
      { src: 'img/galeria/main engine overhaul 7.webp', title: { pt: 'Equipe em Espaço Confinado', en: 'Confined Space Team' } },
      { src: 'img/galeria/main engine overhaul 8.webp', title: { pt: 'Inspeção Final', en: 'Final Inspection' } },
      { src: 'img/galeria/main engine overhaul 9.webp', title: { pt: 'Vista Superior do Motor', en: 'Top View of Engine' } },
      { src: 'img/galeria/main engine overhaul 10.webp', title: { pt: 'Montagem de Componentes', en: 'Component Assembly' } }
    ],
    'aux_engine': [
      { src: 'img/galeria/aux engine overhaul.webp', title: { pt: 'Overhaul Motor Auxiliar', en: 'Aux Engine Overhaul' } },
      { src: 'img/galeria/cylinder cover overhaul.webp', title: { pt: 'Revisão de Cabeçote', en: 'Cylinder Cover Overhaul' } },
      { src: 'img/galeria/cylinder cover overhaul 2.webp', title: { pt: 'Revisão de Cabeçote II', en: 'Cylinder Cover Overhaul II' } },
      { src: 'img/galeria/cylinder cover overhaul 3.webp', title: { pt: 'Manutenção Especializada', en: 'Specialized Maintenance' } },
      { src: 'img/galeria/cylinder cover overhaul 4.webp', title: { pt: 'Usinagem de Cabeçote', en: 'Cylinder Head Machining' } }
    ],
    'turbo_gov': [
      { src: 'img/galeria/turbo charger overhaul.webp', title: { pt: 'Overhaul de Turbina', en: 'Turbocharger Overhaul' } },
      { src: 'img/galeria/turbo charger overhaul 2.webp', title: { pt: 'Manutenção de Turbo', en: 'Turbo Maintenance' } },
      { src: 'img/galeria/aux engine governor.webp', title: { pt: 'Governador Motor Auxiliar', en: 'Aux Engine Governor' } },
      { src: 'img/galeria/aux engine governor 2.webp', title: { pt: 'Manutenção Governador', en: 'Governor Maintenance' } },
      { src: 'img/galeria/aux engine governor 3.webp', title: { pt: 'Ajuste Fino Governador', en: 'Governor Fine Tuning' } }
    ],
    'eletrica': [
      { src: 'img/galeria/alternator bearing renewal.webp', title: { pt: 'Renovação de Mancal', en: 'Alternator Bearing Renewal' } },
      { src: 'img/galeria/alternator bearing renewal 2.webp', title: { pt: 'Manutenção de Alternador', en: 'Alternator Maintenance' } },
      { src: 'img/galeria/alternator vibration analysis.webp', title: { pt: 'Análise de Vibração', en: 'Vibration Analysis' } },
      { src: 'img/galeria/main buss bar troubleshooting.webp', title: { pt: 'Troubleshooting Painel', en: 'Main Bus Bar Troubleshooting' } },
      { src: 'img/galeria/main buss bar troubleshooting 2.webp', title: { pt: 'Manutenção de Barramento', en: 'Bus Bar Maintenance' } },
      { src: 'img/galeria/laser alignment.webp', title: { pt: 'Alinhamento a Laser', en: 'Laser Alignment' } },
      { src: 'img/galeria/mooring winch and windlass motor rewinding.webp', title: { pt: 'Rebobinamento de Motor', en: 'Motor Rewinding' } }
    ],
    'termografia': [
      { src: 'img/galeria/thermographic survey 1.webp', title: { pt: 'Termografia Painel', en: 'Panel Thermography' } },
      { src: 'img/galeria/thermograpfic survey 2.webp', title: { pt: 'Inspeção Termográfica', en: 'Thermographic Survey' } },
      { src: 'img/galeria/thermographic survey high voltage.webp', title: { pt: 'Termografia Alta Tensão', en: 'High Voltage Thermography' } },
      { src: 'img/galeria/thermographic survey high voltage 2.webp', title: { pt: 'Análise Térmica', en: 'Thermal Analysis' } },
      { src: 'img/galeria/thermographic survey high voltage 3.webp', title: { pt: 'Inspeção de Segurança', en: 'Safety Inspection' } },
      { src: 'img/galeria/thermographic survey 1 high voltage 4.webp', title: { pt: 'Painel de Controle', en: 'Control Panel' } },
      { src: 'img/galeria/thermographic survey high voltage 4.webp', title: { pt: 'Detecção de Falhas', en: 'Fault Detection' } },
      { src: 'img/galeria/thermographic survey high voltage 5.webp', title: { pt: 'Detecção de Hotspots', en: 'Hotspot Detection' } },
      { src: 'img/galeria/thermographic survey high voltage 6.webp', title: { pt: 'Relatório Termográfico', en: 'Thermographic Report' } }
    ],
    'rotor': [
      { src: 'img/galeria/rotor sail services.webp', title: { pt: 'Rotor Sails - Instalação', en: 'Rotor Sails Installation' } },
      { src: 'img/galeria/rotor sail repair 2.webp', title: { pt: 'Manutenção Rotor Sail', en: 'Rotor Sail Maintenance' } },
      { src: 'img/galeria/rotor sail repair 3.webp', title: { pt: 'Inspeção em Altura', en: 'Height Inspection' } }
    ],
    'caldeira': [
      { src: 'img/galeria/welding and grinding boiler repair.webp', title: { pt: 'Reparo em Caldeira', en: 'Boiler Repair' } },
      { src: 'img/galeria/welding and grinding boiler repair 2.webp', title: { pt: 'Esmerilhamento Caldeira', en: 'Boiler Grinding' } },
      { src: 'img/galeria/welding repair on tank.webp', title: { pt: 'Solda em Tanque', en: 'Tank Welding Repair' } },
      { src: 'img/galeria/welding repair on tank 2.webp', title: { pt: 'Reparo Estrutural Tanque', en: 'Tank Structural Repair' } },
      { src: 'img/galeria/welding repair.webp', title: { pt: 'Reparo de Solda Geral', en: 'General Welding Repair' } }
    ],
    'hatch': [
      { src: 'img/galeria/hatch coaming insert repair.webp', title: { pt: 'Reparo em Hatch Coaming', en: 'Hatch Coaming Repair' } },
      { src: 'img/galeria/hatch coaming insert repair 2.webp', title: { pt: 'Solda de Insert', en: 'Insert Welding' } },
      { src: 'img/galeria/hatch cover insert repair on shore.webp', title: { pt: 'Reparo de Insert em Terra', en: 'On-shore Insert Repair' } },
      { src: 'img/galeria/ultrassonic leak test on hatch covers.webp', title: { pt: 'Teste Ultrassônico Hatch', en: 'Ultrasonic Leak Test' } }
    ],
    'guindaste': [
      { src: 'img/galeria/deck crane load test.webp', title: { pt: 'Teste de Carga Deck Crane', en: 'Deck Crane Load Test' } },
      { src: 'img/galeria/load testing on provision crane.webp', title: { pt: 'Teste de Carga Provision', en: 'Provision Crane Load Test' } },
      { src: 'img/galeria/deck crane jib repair.webp', title: { pt: 'Reparo Lança Guindaste', en: 'Crane Jib Repair' } }
    ],
    'mooring': [
      { src: 'img/galeria/windlass repair.webp', title: { pt: 'Reparo de Molinete (Windlass)', en: 'Windlass Repair' } }
    ],
    'pintura': [
      { src: 'img/galeria/load line stencil paiting.webp', title: { pt: 'Pintura de Marcação', en: 'Load Line Stencil Painting' } },
      { src: 'img/galeria/load line stencil paiting 2.webp', title: { pt: 'Trabalho em Altura - Costado', en: 'Hull Rope Access' } },
      { src: 'img/galeria/load line stencil painting 2.webp', title: { pt: 'Detalhe Stencil', en: 'Stencil Detail' } },
      { src: 'img/galeria/tramson stencil stern port registry name paiting by rope access team.webp', title: { pt: 'Pintura de Popa (Rope Access)', en: 'Tramson Stencil Painting' } },
      { src: 'img/galeria/tramson stencil stern port registry name paiting by rope access team 2.webp', title: { pt: 'Pintura de Registro', en: 'Registry Name Painting' } }
    ],
    'cruzeiros': [
      { src: 'img/galeria/cruise ship repair on pool roof protections.webp', title: { pt: 'Proteção de Piscina', en: 'Pool Roof Protection' } },
      { src: 'img/galeria/cruise ship repair on pool roof protections 2.webp', title: { pt: 'Manutenção em Altura', en: 'Height Maintenance' } }
    ],
    'compressor': [
      { src: 'img/galeria/compressor installation.webp', title: { pt: 'Instalação de Compressor', en: 'Compressor Installation' } }
    ]
  };

  // --- VARIÁVEIS GLOBAIS ---
  let currentLang = 'pt';
  let typeTimeout = null;

  const gridModal = document.getElementById('galleryGridModal');
  const gridContainer = document.getElementById('modal-gallery-grid');
  const gridTitle = document.getElementById('grid-modal-title');
  const closeGridBtn = document.querySelector('.close-grid-modal');

  const lightbox = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightbox-img');
  const captionText = document.getElementById('caption');
  const closeLightbox = document.querySelector('.close-lightbox');

  // --- LÓGICA DA GALERIA ---
  document.querySelectorAll('.open-gallery-modal').forEach(item => {
    item.addEventListener('click', () => {
      const category = item.getAttribute('data-category');
      const titleSpan = item.querySelector('.overlay span');
      const title = titleSpan ? titleSpan.innerText : 'Galeria';

      gridContainer.innerHTML = '';
      gridTitle.innerText = title;

      const photos = GALLERY_DB[category] || [];

      if (photos.length > 0) {
        photos.forEach(photo => {
          const div = document.createElement('div');
          div.className = 'mini-thumb';
          const photoTitle = photo.title[currentLang] || photo.title['pt'];
          div.innerHTML = `<img src="${photo.src}" alt="${photoTitle}" loading="lazy">`;
          div.addEventListener('click', () => {
            lightbox.style.display = 'flex';
            lightboxImg.src = photo.src;
            if (captionText) captionText.innerText = photoTitle;
          });
          gridContainer.appendChild(div);
        });
      } else {
        gridContainer.innerHTML = '<p style="color:#ccc;">Sem imagens nesta categoria.</p>';
      }
      gridModal.style.display = 'flex';
    });
  });

  if (closeGridBtn) closeGridBtn.addEventListener('click', () => gridModal.style.display = 'none');
  if (closeLightbox) closeLightbox.addEventListener('click', () => lightbox.style.display = 'none');

  window.addEventListener('click', (e) => {
    if (e.target === gridModal) gridModal.style.display = 'none';
    if (e.target === lightbox) lightbox.style.display = 'none';
  });

  // --- TRADUÇÕES ---
  const TRANSLATIONS = {
    'en': {
      'page_title': 'Alfatec Marine | Naval Engineering',
      'meta_desc': 'Complete solutions in ship repair, preventive and predictive maintenance. 24h Global Service.',
      'nav_home': 'Home', 'nav_diff': 'Why Us', 'nav_about': 'About Us', 'nav_services': 'Services', 'nav_projects': 'Gallery', 'btn_contact': 'Contact Us',
      'hero_prefix': 'Global Excellence in',
      'hero_desc': 'Naval Engineering, Predictive Maintenance and Offshore Repairs.<br>Certified quality and readiness <strong>24/7/365</strong>.',
      'btn_explore': 'Explore Solutions',
      'diff_safety_title': 'Total Safety', 'diff_safety_desc': 'Rigorous procedures and class certifications.',
      'diff_team_title': 'Expert Team', 'diff_team_desc': 'Technicians trained in the latest naval technologies.',
      'diff_cost_title': 'Cost-Efficient', 'diff_cost_desc': 'High quality solutions with fair and transparent prices.',
      'about_subtitle': 'LEARN A BIT MORE', 'about_title_2': 'About Us',
      'about_p1': 'We at Alfatec Marine Engineering are dedicated to marine repair and maintenance, offering immediate and complete solutions.',
      'about_p2': 'Our trajectory is based on technical capacity and safety. The goal is to create lasting partnerships, delivering quality and fair prices.',
      'about_p3': 'We understand the urgency of the naval sector. Our experienced team is available <strong>24/7/365</strong>.', 'about_download_folder': 'Download our Brochure',
      'services_subtitle': 'SCOPE OF WORK', 'services_title': 'Everything within safety standards',
      'services_p1': 'Our activities are focused on complete marine engineering solutions.',
      'services_p2': 'We offer comprehensive and safe solutions for any type of vessel, covering everything from heavy mechanics to precision electronics.',
      'btn_engineer': 'Speak to our sales team.', 'serv_nav_hint': 'Scroll to see more services',
      'btn_quote': 'Request Quote',

      'gallery_title': 'Field Operations', 'gallery_modal_title': 'Gallery',
      'gal_item_main': 'Main Engine Overhaul', 'gal_item_aux': 'Aux Engine Overhaul',
      'gal_item_turbo': 'Turbocharger & Governor', 'gal_item_2': 'Electric & Automation',
      'gal_item_termo': 'Thermographic Survey', 'gal_item_rotor': 'Rotor Sail Services',
      'gal_item_caldeira': 'Boiler & Tank Repair', 'gal_item_hatch': 'Hatch Cover Repair',
      'gal_item_guindaste': 'Deck Crane Repair', 'gal_item_mooring': 'Mooring Winch',
      'gal_item_pintura': 'Load Line Stencil', 'gal_item_cruzeiro': 'Cruise Ship Repair',
      'gal_item_4': 'Compressor Installation',

      'video_title': 'Alfatec Commitment',
      'video_p1': 'We believe that quality and readiness are essential in the naval environment.',
      'video_p2': 'Our highly qualified technical team and modern infrastructure ensure that every project is delivered with the maximum efficiency and safety required by the maritime sector.',
      'video_check1': '24h Global Service', 'video_check2': 'International Certifications',
      'policy_title': 'Quality Policy', 'policy_text': 'Alfatec Marine Engineering is committed to offering specialized services with quality, innovation, excellence and total focus on satisfying its clients, collaborators and suppliers, aiming at the continuous improvement of its quality management system and its service delivery processes.', 'policy_role': 'Director', 'partners_title': 'Official Partners:',
      'contact_title': 'Service Channels', 'contact_hq': 'Headquarters', 'contact_24h': '24h Standby', 'contact_email': 'Corporate Email',
      'contact_address': 'Rua Vereador Henrique Soler, 287<br>Santos - SP - Brazil',
      'footer_about_title': 'About Us', 'footer_about_text': 'Wide range of ship repair and maintenance solutions.', 'footer_follow': 'Follow us', 'footer_nav_title': 'Navigate', 'footer_rights': 'All rights reserved',

      'modal_title': 'Contact Us', 'modal_desc': 'Fill out the form to start service via email.',
      'form_name': 'Name',
      'form_company': 'Company',
      'form_phone': 'Phone / WhatsApp',
      'form_subject': 'Subject', 'form_msg': 'Message', 'btn_send': 'Send Message',

      'serv_01': 'General Mechanics', 'desc_serv_01': 'General mechanical services for all types of vessels.',
      'serv_02': 'Engines Overhaul', 'desc_serv_02': 'General overhaul of main engine and auxiliary engine (MAN B&W, Wartsila, Sulzer, MaK, Pielstick, Yanmar, Daihatsu, Mitsubishi, UE Akasaka etc).',
      'serv_03': 'Welding & Boilermaking', 'desc_serv_03': 'Class-approved welding services and plate/boilermaking work (ABS certified welders).',
      'serv_04': 'Cranes & Booms', 'desc_serv_04': 'Cranes and booms services (structural, hydraulic, control and automation).',
      'serv_05': 'Load Test', 'desc_serv_05': 'Load testing of cranes, overhead cranes, davits and winches.',
      'serv_06': 'Electric & Automation', 'desc_serv_06': 'Electrical repairs and automation systems.',
      'serv_07': 'Rewinding', 'desc_serv_07': 'Rewinding of electric motors and alternators LV and HV.',
      'serv_08': 'Parts Supply', 'desc_serv_08': 'Supply of parts (electronic, electrical, components, equipment, etc.).',
      'serv_09': 'Navigation & Bridge', 'desc_serv_09': 'Repair and maintenance of navigation, bridge, communication and steering equipment.',
      'serv_10': 'Radio & VDR', 'desc_serv_10': 'Radio inspection and VDR APTs in partnership with major brands.',
      'serv_11': 'Safety Equipment', 'desc_serv_11': 'Safety equipment inspections (lifeboats, rescue boats, davits and FFE).',
      'serv_12': 'Marine Elevators', 'desc_serv_12': 'Inspection and repair services for marine elevators of all brands and types.',
      'serv_13': 'Technical Inspections', 'desc_serv_13': 'Technical vessel inspections, pre-sale, post-sale, ISM, etc.',
      'serv_14': 'Welding Inspector L2', 'desc_serv_14': 'Level II Welding Inspector – Welder qualifications and procedures.',
      'serv_15': 'Predictive Maint.', 'desc_serv_15': 'Predictive maintenance such as: Thermographic inspection, vibration analysis and optical / laser alignment.',
      'serv_16': 'Oil Analysis', 'desc_serv_16': 'NDT oil laboratory test analysis.',
      'serv_17': 'Ultrassom & Thick.', 'desc_serv_17': 'Class approved services for ultrasonic and thickness measurement.',
      'serv_18': 'Class Appr. IWS', 'desc_serv_18': 'Class approved IWS (In-Water Survey).',
      'serv_19': 'Hull Cleaning', 'desc_serv_19': 'Hull cleaning in strategic ports and underwater services not limited to inspection, but also welding.',
      'stats_ships': 'Ships Serviced', 'stats_jobs': 'Jobs Completed', 'stats_score': 'Client Satisfaction',
    },
    'pt': {
      'page_title': 'Alfatec Marine | Engenharia Naval',
      'meta_desc': 'Alfatec Marine Engineering - Soluções completas em reparo naval, manutenção preventiva e preditiva. Atendimento 24h global.',
      'nav_home': 'Início', 'nav_diff': 'Diferenciais', 'nav_about': 'Sobre Nós', 'nav_services': 'Serviços', 'nav_projects': 'Galeria', 'btn_contact': 'Fale Conosco',
      'hero_prefix': 'Excelência Global em',
      'hero_desc': 'Engenharia Naval, Manutenção Preditiva e Reparos Offshore.<br>Qualidade certificada e prontidão <strong>24/7/365</strong>.',
      'btn_explore': 'Explorar Soluções',
      'diff_safety_title': 'Segurança Total', 'diff_safety_desc': 'Procedimentos rigorosos e certificações de classe.',
      'diff_team_title': 'Equipe Expert', 'diff_team_desc': 'Técnicos treinados nas mais recentes tecnologias navais.',
      'diff_cost_title': 'Custo-Eficiente', 'diff_cost_desc': 'Soluções de alta qualidade com preços justos e transparentes.',
      'about_subtitle': 'SAIBA MAIS UM POUCO', 'about_title_2': 'Sobre Nós',
      'about_p1': 'Nós da Alfatec Marine Engineering, somos dedicados à reparação e manutenção marítima, oferecendo soluções imediatas e completas.',
      'about_p2': 'Nossa trajetória é baseada na capacidade técnica e segurança. O objetivo é criar parcerias duradouras, entregando qualidade e preços justos.',
      'about_p3': 'Entendemos a urgência do setor naval. Nossa equipe experiente está disponível <strong>24/7/365</strong> para atender suas necessidades com confiabilidade.', 'about_download_folder': 'Baixe nosso Folder',
      'services_subtitle': 'ESCOPO DE TRABALHO', 'services_title': 'Tudo dentro das normas de segurança',
      'services_p1': 'Nossas atividades estão focadas em soluções completas de engenharia marítima.',
      'services_p2': 'Oferecemos soluções abrangentes e seguras para qualquer tipo de navio, cobrindo desde a mecânica pesada até a eletrônica de precisão.',
      'btn_engineer': 'Fale com o nosso time comercial.', 'serv_nav_hint': 'Navegue pelos serviços',
      'btn_quote': 'Solicitar Cotação',

      'gallery_title': 'Atuação em Campo', 'gallery_modal_title': 'Galeria',
      'gal_item_main': 'Overhaul Motor Principal', 'gal_item_aux': 'Overhaul Motor Auxiliar',
      'gal_item_turbo': 'Turbinas e Governadores', 'gal_item_2': 'Elétrica e Automação',
      'gal_item_termo': 'Inspeção Termográfica', 'gal_item_rotor': 'Serviços Rotor Sail',
      'gal_item_caldeira': 'Caldeiras e Tanques', 'gal_item_hatch': 'Reparo Hatch Cover',
      'gal_item_guindaste': 'Reparo de Guindastes', 'gal_item_mooring': 'Guinchos e Molinetes',
      'gal_item_pintura': 'Pintura Técnica', 'gal_item_cruzeiro': 'Manutenção em Cruzeiros',
      'gal_item_4': 'Instalação de Compressor',

      'video_title': 'Compromisso Alfatec',
      'video_p1': 'Acreditamos que a qualidade e a prontidão são essenciais no ambiente naval.',
      'video_p2': 'Nossa equipe técnica altamente qualificada e nossa infraestrutura moderna garantem que cada projeto seja entregue com a máxima eficiência e segurança que o setor maritimo exige.',
      'video_check1': 'Atendimento 24h Global', 'video_check2': 'Certificações Internacionais',
      'policy_title': 'Política de Qualidade', 'policy_text': 'A Alfatec Marine Engineering tem o compromisso de oferecer serviços especializados com qualidade, inovação, excelência e total foco em satisfazer seus clientes, colaboradores e fornecedores, visando a melhoria contínua do seu sistema de gestão de qualidade e de seus atendimentos e processos de prestação de serviço.', 'policy_role': 'Diretor', 'partners_title': 'Parceiros Oficiais:',
      'contact_title': 'Canais de Atendimento', 'contact_hq': 'Sede Operacional', 'contact_24h': 'Plantão 24h', 'contact_email': 'Email Corporativo',
      'contact_address': 'Rua Vereador Henrique Soler, 287<br>Santos - SP',
      'footer_about_title': 'Sobre Nós', 'footer_about_text': 'Grande variedade de soluções de reparo de navios e manutenção preventiva/preditiva.', 'footer_follow': 'Siga-nos', 'footer_nav_title': 'Navegue', 'footer_rights': 'Todos os direitos reservados',

      'modal_title': 'Fale Conosco', 'modal_desc': 'Preencha o formulário para iniciar o atendimento via e-mail.',
      'form_name': 'Nome',
      'form_company': 'Empresa',
      'form_phone': 'Telefone / WhatsApp',
      'form_subject': 'Assunto', 'form_msg': 'Mensagem', 'btn_send': 'Enviar Mensagem',

      'serv_01': 'Serviços Mecânicos', 'desc_serv_01': 'Serviços mecânicos em geral.',
      'serv_02': 'Revisão de Motores', 'desc_serv_02': 'Revisão geral do motor principal e motor auxiliar (MAN B&W, Wartsila, Sulzer, MaK, Pielstick, Yanmar, Daihatsu, Mitsubishi, UE Akasaka etc).',
      'serv_03': 'Soldagem & Caldeiraria', 'desc_serv_03': 'Serviços de soldagem aprovados pela classe e trabalho de chapa/caldeiraria (soldadores certificados pela ABS).',
      'serv_04': 'Guindastes e Lanças', 'desc_serv_04': 'Serviços de guindastes e lanças (estrutural, hidráulico, controle e automação).',
      'serv_05': 'Teste de Carga', 'desc_serv_05': 'Teste de carga de guindastes, pontes rolantes, turcos e guinchos.',
      'serv_06': 'Elétrica e Automação', 'desc_serv_06': 'Reparos elétricos e de automação.',
      'serv_07': 'Rebobinamento', 'desc_serv_07': 'Rebobinamento de motores elétricos e alternadores BT e AT.',
      'serv_08': 'Fornecimento de Peças', 'desc_serv_08': 'Fornecimento de peças (eletrônicas, elétricas, componentes, equipamentos etc).',
      'serv_09': 'Navegação e Ponte', 'desc_serv_09': 'Reparo e manutenção de equipamentos de navegação, pontes, comunicação e governo.',
      'serv_10': 'Rádio e VDR', 'desc_serv_10': 'Inspeção rádio e APTs VDR em parceria com grandes marcas.',
      'serv_11': 'Equip. de Segurança', 'desc_serv_11': 'Inspeções de equipamentos segurança (baleeiras, botes salva-vidas, turcos e FFE).',
      'serv_12': 'Elevadores Marítimos', 'desc_serv_12': 'Serviços de inspeção e reparo para elevadores marítimos de todas as marcas e tipos.',
      'serv_13': 'Inspeções Técnicas', 'desc_serv_13': 'Inspeções técnicas de embarcações, pré venda, pós venda, ISM, etc.',
      'serv_14': 'Inspetor Solda N2', 'desc_serv_14': 'Inspetor de soldagem nível II – Qualificações de soldadores e procedimentos.',
      'serv_15': 'Manutenção Preditiva', 'desc_serv_15': 'Manutenção preditiva como: Inspeção termográfica, analise de vibrações e alinhamento ótico / laser.',
      'serv_16': 'Análise de Óleo', 'desc_serv_16': 'Análise de teste de laboratório de óleo NDT.',
      'serv_17': 'Ultrassom e Espessura', 'desc_serv_17': 'Serviços aprovados para classe de medição de ultra-som e espessura.',
      'serv_18': 'IWS Classificado', 'desc_serv_18': 'IWS aprovado pela classe.',
      'serv_19': 'Limpeza de Casco', 'desc_serv_19': 'Limpeza de casco em portos estratégicos e serviços subaquáticos não limitados à inspeção, mas também à soldagem.',
      'stats_ships': 'Navios Atendidos', 'stats_jobs': 'Trabalhos Concluídos', 'stats_score': 'Satisfação Cliente',
    }
  };

  function initTypewriter(lang) {
    const typeTextSpan = document.getElementById('typewriter-text');
    if (!typeTextSpan) return;

    if (typeTimeout) clearTimeout(typeTimeout);

    const TYPEWRITER_WORDS = {
      'pt': ["Reparo Naval", "Motores Diesel", "Automação", "Soldagem & Caldeiraria", "Inspeções Técnicas", "Manutenção Preditiva"],
      'en': ["Ship Repair", "Diesel Engines", "Automation", "Welding & Boilermaking", "Technical Inspections", "Predictive Maintenance"]
    };

    const words = TYPEWRITER_WORDS[lang] || TYPEWRITER_WORDS['pt'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
      const currentWord = words[wordIndex];

      if (isDeleting) {
        typeTextSpan.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50;
      } else {
        typeTextSpan.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100;
      }

      if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        typeSpeed = 2000;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500;
      }

      typeTimeout = setTimeout(type, typeSpeed);
    }

    type();
  }

  function changeLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('alfatec_lang', lang);

    const pageTitle = document.getElementById('page-title');
    const metaDesc = document.getElementById('meta-desc');
    if (pageTitle && TRANSLATIONS[lang]['page_title']) pageTitle.innerText = TRANSLATIONS[lang]['page_title'];
    if (metaDesc && TRANSLATIONS[lang]['meta_desc']) metaDesc.setAttribute('content', TRANSLATIONS[lang]['meta_desc']);

    const elements = document.querySelectorAll('[data-translate]');

    elements.forEach(el => {
      const key = el.getAttribute('data-translate');
      if (TRANSLATIONS[lang][key]) {
        if (['hero_title', 'about_p3', 'hero_desc', 'contact_address'].includes(key)) {
          el.innerHTML = TRANSLATIONS[lang][key];
        } else {
          el.innerText = TRANSLATIONS[lang][key];
        }
      }
    });

    const currentFlag = document.getElementById('current-flag');
    if (currentFlag) {
      const flags = {
        'en': 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Flag_of_the_United_States.svg/64px-Flag_of_the_United_States.svg.png',
        'pt': 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Flag_of_Brazil.svg/64px-Flag_of_Brazil.svg.png'
      };
      currentFlag.src = flags[lang];
    }

    initTypewriter(lang);
  }

  const setupCarousel = (wrapperSelector, cardSelector, btnLeftId, btnRightId) => {
    const wrapper = document.querySelector(wrapperSelector);
    const btnLeft = document.getElementById(btnLeftId);
    const btnRight = document.getElementById(btnRightId);
    if (!wrapper || !btnLeft || !btnRight) return;

    const getScrollAmount = () => {
      const card = wrapper.querySelector(cardSelector);
      return card ? card.offsetWidth + 20 : 300;
    };
    btnLeft.addEventListener('click', () => wrapper.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' }));
    btnRight.addEventListener('click', () => wrapper.scrollBy({ left: getScrollAmount(), behavior: 'smooth' }));
  };

  setupCarousel('.services-slider-area', '.service-mini-card', 'serv-left', 'serv-right');
  setupCarousel('.gallery-wrapper', '.gallery-item', 'scroll-left', 'scroll-right');

  const videoElement = document.getElementById('promoVideo');
  if (videoElement) {
    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) videoElement.play().catch(e => console.warn("Autoplay bloqueado"));
        else videoElement.pause();
      });
    }, { threshold: 0.5 });
    videoObserver.observe(videoElement);
  }

  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });
    document.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      });
    });
  }

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        revealObserver.unobserve(entry.target);
      }
    });
  });
  document.querySelectorAll('.hidden').forEach((el) => revealObserver.observe(el));

  document.getElementById('lang-en')?.addEventListener('click', (e) => { e.preventDefault(); changeLanguage('en'); });
  document.getElementById('lang-pt')?.addEventListener('click', (e) => { e.preventDefault(); changeLanguage('pt'); });

  const savedLang = localStorage.getItem('alfatec_lang');
  const userLang = savedLang || (navigator.language || navigator.userLanguage).toLowerCase().startsWith('pt') ? 'pt' : 'en';
  changeLanguage(userLang);

  const contactModal = document.getElementById("contactModal");
  const serviceModal = document.getElementById("serviceModal");

  document.querySelectorAll(".open-modal").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      if (contactModal) contactModal.style.display = "flex";
    });
  });

  const modalTitle = document.getElementById("modal-service-title");
  const modalDesc = document.getElementById("modal-service-desc");
  document.querySelectorAll(".open-service-modal").forEach(card => {
    card.addEventListener("click", () => {
      const key = card.getAttribute("data-key");
      const descKey = "desc_" + key;
      if (TRANSLATIONS[currentLang][key]) {
        modalTitle.innerText = TRANSLATIONS[currentLang][key];
        modalDesc.innerText = TRANSLATIONS[currentLang][descKey];
        if (serviceModal) serviceModal.style.display = "flex";
      }
    });
  });

  const btnQuoteService = document.getElementById("btn-quote-service");
  if (btnQuoteService && contactModal) {
    btnQuoteService.addEventListener("click", (e) => {
      e.preventDefault();
      const serviceTitle = modalTitle.innerText;
      serviceModal.style.display = "none";
      contactModal.style.display = "flex";
      const subjectSelect = document.querySelector('select[name="_subject"]');
      const msgTextarea = document.querySelector('textarea[name="message"]');
      if (subjectSelect) subjectSelect.value = "Cotacao";
      if (msgTextarea) msgTextarea.value = `Olá, solicito orçamento para: ${serviceTitle}.\n\nDetalhes: ...`;
    });
  }

  document.querySelectorAll(".close-modal, .close-service-modal").forEach(btn => {
    btn.addEventListener("click", () => {
      if (contactModal) contactModal.style.display = "none";
      if (serviceModal) serviceModal.style.display = "none";
    });
  });
  window.addEventListener("click", (e) => {
    if (e.target === serviceModal) serviceModal.style.display = "none";
    if (e.target === contactModal) contactModal.style.display = "none";
  });

  const contactForm = document.getElementById('alfatecForm');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button');
      const originalText = btn.innerText;

      btn.innerText = "Enviando...";
      btn.disabled = true;

      const formData = new FormData(contactForm);

      fetch("https://formsubmit.co/ajax/2d7541cf95f1346b2175e608216233d9", {
        method: "POST",
        body: formData
      })
        .then(response => response.json())
        .then(data => {
          formStatus.style.display = 'block';
          formStatus.style.color = '#1a5c96';
          formStatus.innerText = "Mensagem enviada com sucesso! Entraremos em contato.";
          contactForm.reset();
          setTimeout(() => {
            contactModal.style.display = "none";
            formStatus.style.display = 'none';
          }, 3000);
        })
        .catch(error => {
          formStatus.style.display = 'block';
          formStatus.style.color = '#ff4444';
          formStatus.innerText = "Erro ao enviar. Tente novamente ou use o telefone.";
          console.error('Erro:', error);
        })
        .finally(() => {
          btn.innerText = originalText;
          btn.disabled = false;
        });
    });
  }

  // --- LÓGICA DO DARK MODE (NOVO) ---
  const themeBtn = document.getElementById('theme-toggle');
  const themeIcon = themeBtn.querySelector('i');
  const body = document.body;

  // 1. Verificar se já existe preferência salva
  const savedTheme = localStorage.getItem('alfatec_theme');

  if (savedTheme === 'dark') {
    body.setAttribute('data-theme', 'dark');
    themeIcon.classList.replace('ph-moon', 'ph-sun');
  }

  // 2. Função de Troca
  themeBtn.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');

    if (currentTheme === 'dark') {
      // Mudar para Light
      body.removeAttribute('data-theme');
      themeIcon.classList.replace('ph-sun', 'ph-moon');
      localStorage.setItem('alfatec_theme', 'light');
    } else {
      // Mudar para Dark
      body.setAttribute('data-theme', 'dark');
      themeIcon.classList.replace('ph-moon', 'ph-sun');
      localStorage.setItem('alfatec_theme', 'dark');
    }
  });
});