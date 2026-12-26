(function(){
  var i18n = {
    it: {
      areas_title:"Dove lavoriamo insieme",
      area1_t:"Consulenza AI",
      area1_d:"Individuare dove l’intelligenza artificiale può generare valore, prima di investire in tecnologia.",
      area2_t:"Sistemi AI",
      area2_d:"Sviluppare assistenti intelligenti che consultano i documenti dell’azienda e restituiscono risposte verificabili.",
      home_rag_res_k:"15 minuti",
      home_rag_res_v:"per gestire le criticità operative con il RAG, contro i 60 minuti di prima.",
      area2_res2_k:"2 ore",
      area2_res2_v:"per la gestione post evento, invece di mezza giornata o una giornata.",
      area3_t:"Formazione",
      area3_d:"Integrare l’intelligenza artificiale nel lavoro quotidiano, sviluppando competenze e autonomia.",
      area3_res_k:"36 professionisti",
      area3_res_v:"affiancati con incontri individuali e di gruppo.",
      area4_t:"Governance",
      area4_d:"Valutare quali tecnologie adottare, quali dati proteggere e quali soluzioni mantenere nell’infrastruttura aziendale.",
      home_local_res_k:"80 risposte corrette",
      area4_res_v:"su 100 domande di prova, con modelli AI eseguiti all’interno dell’organizzazione.",
      home_all_projects:"Tutti i progetti",
      home_career_title:"Il mio percorso",
      home_career_link:"Leggi il percorso",
      local_how_privacy:"Le richieste vengono elaborate in locale, senza inviare dati all’esterno.",
      local_hw:"I modelli giravano su un portatile aziendale, senza scheda grafica dedicata.",
      local_colab:"Il fine-tuning e la quantizzazione, con Unsloth, sono avvenuti su Google Colab: un servizio che presta in cloud RAM, GPU, TPU e vCPU, su hardware fisico di proprietà di Google e condiviso con altri utenti.",
      local_flow_aria:"Fasi della sperimentazione",
      local_how_note:"Le tre fasi: dati, modelli, esecuzione in locale. Nessun riferimento a configurazioni interne.",
      local_why_label:"Perché farlo",
      how_steps_aria:"Fasi del sistema",
      how_s5_desc:"Ogni risposta include riferimenti alle fonti originali per consentire la verifica e l’approfondimento.",
      how_s5_title:"Verifica",
      how_s4_desc:"Il sistema genera una risposta sintetica e contestualizzata, basata sui contenuti trovati.",
      how_s4_title:"Risposta",
      how_s3_desc:"La richiesta dell’utente viene confrontata con i contenuti indicizzati per individuare i passaggi più rilevanti e pertinenti.",
      how_s3_title:"Ricerca",
      how_s2_desc:"I contenuti vengono elaborati e indicizzati per consentire una ricerca efficace.",
      how_s2_title:"Elaborazione",
      how_s1_desc:"Contenuti autorizzati provenienti da diverse aree.",
      how_s1_title:"Fonti",
      how_flow_aria:"Schema del funzionamento",
      how_c4:"Risposta con riferimenti alle fonti",
      how_c3:"Ricerca nei contenuti indicizzati",
      how_c2:"Elaborazione e indicizzazione",
      how_c1:"Contenuti aziendali autorizzati",
      how_note:"Lo schema mostra il funzionamento in termini generali, senza dettagli interni o informazioni riservate.",
      rag_fig_aria:"Figura: una testina di lettura sceglie una fra quattro fonti.",
      rag_fig_svg:"Quattro dischi in una cassa e una sola testina di lettura che scorre su una guida sopra di loro. Dove si ferma, il disco sotto la testina esce dalla copertina.",
      rag_fig_hint:"Scegli una fonte: sono i quattro tipi di contenuto che l’assistente consulta.",
      rag_fig_start:"Un solo punto di accesso per le fonti aziendali.",
      rag_fig_reading:"La testina sta leggendo {name}.",
      rag_fig_src1:"Ticket",
      rag_fig_src2:"Inventario",
      rag_fig_src3:"Documenti",
      rag_fig_src4:"Procedure",
      how_lead:"Il sistema legge i contenuti aziendali autorizzati e risponde alle domande citando le fonti.",
      case_how_label:"Come funziona",
      c1_feedback:"Oggi lo strumento è usato da un’intera Unità Operativa, che ne dà un riscontro positivo, e dal suo Responsabile. Anche chi non lo usava l’ha visto in mano ai colleghi e l’ha provato.",
      case_issues_label:"Dopo il lancio",
      c1_impact4_v:"secondo i riscontri degli utenti sono corrette e collegano anche lo storico dei problemi passati.",
      c1_impact5_k:"Progetto AI aziendale, dopo il RAG:",
      c1_impact5_v:"grazie al RAG sono stato selezionato come uno dei 6 dipendenti InfoCamere nel progetto di soluzioni AI aziendali, gestito da 1 direttore e 1 vicedirettore.",
      c1_impact4_k:"Risposte:",
      c1_impact3_v:"14 utenti, il Responsabile e 13 suoi collaboratori, fino a 15 domande al giorno.",
      c1_impact3_k:"Uso:",
      c1_impact2_v:"da mezza giornata o una giornata a 2 ore.",
      c1_impact2_k:"Analisi dopo un problema",
      c1_impact_how_k:"Come l’ho misurato:",
      c1_impact_how_v:"con feedback quantitativi interni degli utenti, raccolti per un anno sui casi gestiti in quel periodo.",
      c1_impact_cost_k:"Costo evitato:",
      c1_impact_cost_v:"non ho sviluppato un modello su misura: ho riusato in modo diverso gli strumenti e le risorse che l’azienda aveva già.",
      c1_impact_priv_k:"Dati non pubblicabili:",
      c1_impact_priv_v:"alcuni dati non si possono pubblicare, quindi qui trovi solo quelli che posso dichiarare.",
      c1_impact1_v:"da un’ora a 15 minuti.",
      c1_impact1_k:"Gestione di un problema",
      case_impact_label:"Risultati",
      tech_p1:"Le fonti si aggiornano tutte insieme. Lo strumento è utilizzabile da ogni utente che ha l’accesso aziendale.",
      tech_p2:"Divido i documenti in porzioni per paragrafo, lunghezza e sezione. Oggi la ricerca funziona per parole; sto implementando la ricerca vettoriale, per significato, non ancora in uso.",
      tech_p3:"La risposta è generata da un modello in cloud, guidato da istruzioni scritte per questo uso. Controllo ogni giorno i feedback degli utenti e analizzo i log. Se lo strumento non trova risposte, sistemo il percorso verso le fonti e le istruzioni.",
      outside_label:"Fuori dal lavoro",
      sec_outside:"Hobby",
      outside_link:"Vedi gli hobby",
      outside_lead:"Musica Hi-Fi, fotografia, orologi, libri e animali.",
      page_title_outside:"Hobby | Nicolò Forcolin",
      page_description_outside:"Musica Hi-Fi, fotografia, orologi, libri e animali: gli hobby di Nicolò Forcolin fuori dal lavoro.",
      out_music_label:"Musica Hi‑Fi",
      out_music_desc:"Suono la chitarra e, a tempo perso, la batteria.",
      out_artists_desc:"Tra i miei artisti preferiti ci sono Miles Davis, Marcus Miller, YES, Bach, Black Sabbath, Jean‑Luc Ponty, Igorrr e Jack White.",
      out_music_link:"Vedi il profilo Spotify",
      out_audio_desc:"Sono un audiofilo. In cuffia ascolto con modelli Sony e HiFiMan, a casa con un impianto Sony.",
      out_photo_label:"Fotografia",
      out_photo_desc:"Sto ampliando il mio profilo Instagram con sole foto scattate da me, sistemate con preset in Lightroom Mobile. Mi piacerebbe avere una Leica Q3.",
      out_photo_link:"Vedi il profilo Instagram",
      out_books_label:"Letture",
      out_books_desc:"Leggo soprattutto biografie e autobiografie.",
      out_watch_label:"Orologi",
      out_watch_desc:"Sono appassionato di orologi. Il mio preferito in assoluto è l’Omega Speedmaster, sia nella versione base sia nella First Omega In Space.",
      out_pets_label:"Animali",
      out_pets_desc:"Amo i gatti e i rettili.",
      page_description_experience:"Il percorso di Nicolò Forcolin: dalle polizze al RAG in produzione, passando per il Service Desk.",
      page_title_experience:"Percorso | Nicolò Forcolin",
      experience_lead:"Dalle polizze al RAG in produzione, passando per il Service Desk.",
      page_title_notfound:"Pagina non trovata | Nicolò Forcolin",
      page_description_notfound:"La pagina che cercavi non esiste o è stata spostata.",
      nf_title:"Questa pagina è andata in ferie",
      nf_lead:"Non ha avvisato nessuno, ma il bello del sito è ancora qui.",
      nf_home:"Torna alla home",
      nf_error:"Se pensi che sia un errore, scrivimi:",
      sec_percorso:"Percorso",
      xp5_link:"Vedi le iniziative",
      xp5_lead:"36 colleghi di altre Unità affiancati nell’uso dell’AI, in gruppo e uno a uno, su loro richiesta.",
      xp5_desc:"Sono Social Ambassador di InfoCamere.",
      xp5_title:"Advisory e adozione dell’AI",
      xp5_period:"2025 – oggi",
      xp4_link:"Leggi il progetto RAG",
      xp4_lead:"Ho messo in produzione due sistemi RAG e poi li ho unificati. Oggi lo usa un’intera Unità Operativa con il suo Responsabile.",
      xp4_desc:"Con il mio Responsabile ho definito le esigenze operative e scelto lo strumento. Ne seguo fonti, webapp, test e adozione, insieme ad altre Unità e al middle management. Riduce il tempo per gestire una criticità e per l’analisi post evento.",
      xp4_desc2:"In parallelo ho fatto una sperimentazione di modelli AI in locale. Grazie al RAG sono stato selezionato per un progetto successivo di soluzioni AI aziendali, gestito da 1 direttore e 1 vicedirettore: sono uno dei 6 dipendenti InfoCamere coinvolti.",
      xp4_title:"Referente del RAG aziendale, InfoCamere",
      xp4_period:"2026 – oggi",
      xp3_desc:"Collaboro alla gestione dell’infrastruttura IT del sistema camerale italiano, con un occhio fisso sull’affidabilità del servizio.",
      xp3_title:"Service Desk, InfoCamere",
      xp3_period:"2022 – oggi",
      xp2_desc:"Il primo ruolo operativo nell’IT: infrastruttura e troubleshooting.",
      xp2_grant:"Borsa di studio Google per WorkInTech, prima edizione italiana.",
      xp2_title:"Specialista IT in stage, IdeaGrip",
      xp2_period:"Feb – Set 2022",
      xp1_desc:"Clienti veri, in un settore molto regolamentato.",
      xp1_title:"Consulente assicurativo, Assicurazioni Generali",
      xp1_period:"Ott 2020 – Feb 2022",
      adv_internal_desc:"Su loro richiesta ho affiancato 36 colleghi, in incontri di gruppo e individuali: ho mostrato come usare i propri strumenti di lavoro e l’AI per rendere più efficaci i tool in produzione.",
      adv_internal_title:"Consulenza interna sull’AI per i colleghi",
      advisory_internal_label:"Advisory interna",
      c1_role3_v:"diffusione tra i membri dell’Unità, test, gestione dei problemi, raccolta dei feedback in fase di test e dopo il lancio, adozione.",
      c1_role3_k:"Con gli utenti:",
      c1_role2_v:"reperimento e pulizia dei dati e delle fonti, realizzazione e lancio dei due sistemi RAG, poi la loro unificazione, la webapp, la logica delle risposte e il manuale d’uso allegato.",
      c1_role2_k:"In prima persona:",
      c1_role1_v:"definizione delle esigenze operative e condivisione dello strumento.",
      c1_role0_k:"Le mie decisioni:",
      c1_role0_v:"scelta del modello AI di partenza e progettazione dello strumento per la massima fruibilità.",
      c1_role1_k:"Con il mio Responsabile:",
      c1_role4_k:"Con altre Unità e il middle management:",
      c1_role4_v:"coordinamento del progetto.",
      case_role_label:"Il mio ruolo",
      enablement_label:"Formazione e adozione",
      enablement_title:"Condividere l’esperienza sul campo",
      enablement_desc:"Ho partecipato come relatore a incontri interni sull’AI. Dal 2025 sono anche Social Ambassador di InfoCamere: promuovo la cultura digitale e condivido l’esperienza maturata nel lavoro.",
      hero_intro:[
        [{t:"Conosco persone, parlo di cose, le faccio."}],
        [{t:"Informatico per PA e imprese, racconto l’AI e la porto nei processi aziendali."}],
        [{t:"Prendiamoci un caffè",href:"contatti.html",cta:true}]
      ],
      stats_label:"In numeri",
      stat1_v:"36",
      stat1_k:"professionisti affiancati e formati",
      stat2_v:"80%",
      stat2_k:"di risposte corrette sul modello AI in locale",
      stat4_v:"75%",
      stat4_k:"di tempo in meno per gestione ed analisi del problema, grazie al RAG",
      home_clients_pre:"Ho lavorato con",
      hero_more:"Continua a scorrere la pagina",
      faq_title:"Domande frequenti",
      faq1_q:"Lavori solo con la PA?",
      faq1_a:"No. Il mio lavoro nasce nella PA, ma gli stessi problemi li hanno PMI e professionisti.",
      how_title:"Come lavoro",
      how1_t:"Caffè o videochiamata",
      how1_d:"Mi racconti che lavoro fate e quali attività tornano ogni giorno. Non serve preparare niente.",
      how2_t:"Un’analisi onesta",
      how2_d:"Ti ascolto. Guardo documenti, strumenti e passaggi. Ti dico dove l’AI può aiutare e dove invece non serve.",
      how3_t:"Un primo strumento piccolo",
      how3_d:"Partiamo da un caso solo, provato sul lavoro vero. Se funziona lo allarghiamo.",
      faq2_q:"I dati restano in azienda?",
      faq2_a:"Dipende dall’architettura. Con modelli che girano nell’infrastruttura dell’organizzazione i documenti non escono: li ho provati, con 80 risposte corrette su 100 domande di prova. Con un servizio esterno i dati passano da un fornitore, e va valutato caso per caso.",
      faq3_q:"Da dove si parte?",
      faq3_a:"Da un problema che vi fa perdere tempo ogni settimana. Il RAG aziendale è nato così: oggi un problema si gestisce in 15 minuti invece di un’ora, e l’analisi dopo un problema richiede 2 ore invece di mezza giornata o una giornata.",
      skip_to_content:"Vai al contenuto",
      page_title:"Nicolò Forcolin | AI nei processi aziendali, per PA e imprese",
      page_description:"Informatico per PA e imprese, racconto l’AI e la porto nei processi aziendali. Un assistente AI che ho creato porta l’analisi post evento da mezza giornata o una giornata a 2 ore.",
      rag_step1_kicker:"Fonti iniziali",
      rag_step1_title:"Documentazione e storico delle criticità",
      rag_step1_desc:"Due raccolte di conoscenza consultate separatamente.",
      rag_step2_kicker:"Prima implementazione",
      rag_step2_title:"Due sistemi RAG",
      rag_step2_desc:"Ricerca dedicata alle esigenze operative e documentali.",
      rag_step3_kicker:"Evoluzione",
      rag_step3_title:"Unificazione e nuove fonti",
      rag_step3_desc:"Un progetto più ampio per ricostruire il contesto.",
      local_step1_title:"Dataset controllati",
      local_step1_desc:"Dati preparati con un top manager per le prove.",
      local_step2_title:"Llama e Gemma",
      local_step2_desc:"Fine-tuning con Unsloth su Google Colab, con PC, account e dati aziendali.",
      local_step3_title:"Ollama e demo locali",
      local_step3_desc:"Inferenza e dimostrazioni in locale.",
      back_to_site:"Torna alla home",
      colophon_title:"Contatti",
      cta_title:"Per parlare di un progetto",
      cta_button:"Scrivimi",
      gl_title:"Parole tecniche",
      gl_rag_t:"RAG",
      gl_rag_d:"«Retrieval-Augmented Generation». L’assistente prima cerca nei documenti dell’azienda i passaggi pertinenti, poi scrive la risposta basandosi su quelli e indicando le fonti.",
      gl_idx_t:"Indicizzazione",
      gl_idx_d:"Preparare i documenti perché si possano ritrovare in fretta, come l’indice di un libro.",
      gl_vec_t:"Ricerca vettoriale",
      gl_vec_d:"Ricerca per significato e non per parole esatte: trova anche testi che dicono la stessa cosa con altre parole.",
      gl_llm_t:"Modello AI",
      gl_llm_d:"Programma addestrato su grandi quantità di testo, capace di scrivere risposte in linguaggio naturale.",
      gl_web_t:"Webapp",
      gl_web_d:"Applicazione che si usa dal browser, senza installare nulla.",
      gl_open_t:"Modello aperto",
      gl_open_d:"Modello AI i cui file si possono scaricare e far girare sul proprio computer, senza passare da un servizio esterno.",
      gl_ft_t:"Fine-tuning",
      gl_ft_d:"Ulteriore addestramento di un modello già pronto, su esempi specifici, per specializzarlo su un tema.",
      gl_inf_t:"Inferenza",
      gl_inf_d:"L’uso del modello per produrre una risposta, che è cosa diversa dall’addestrarlo.",
      gl_par_t:"Miliardi di parametri",
      gl_par_d:"Misura la dimensione di un modello: più parametri di solito significano più capacità, ma anche più memoria e tempo per rispondere.",
      gl_hal_t:"Informazioni inventate",
      gl_hal_d:"Risposte che suonano plausibili ma non corrispondono ai fatti o alle fonti. Si chiamano anche «allucinazioni».",
      gl_loc_t:"In locale",
      gl_loc_d:"Il modello gira su computer controllati dall’organizzazione, senza inviare dati a servizi esterni.",
      gl_tools_t:"Hugging Face, Ollama, Unsloth, Google Colab",
      gl_tools_d:"Strumenti: Hugging Face è il sito da cui si scaricano i modelli aperti, Ollama è il programma che li fa girare sul proprio computer, Unsloth serve a fare il fine-tuning più velocemente, Google Colab è il servizio che presta in cloud la potenza di calcolo.",
      gl_quant_t:"Quantizzazione",
      gl_quant_d:"Ridurre la precisione dei numeri con cui un modello è scritto, così occupa meno memoria e gira su computer comuni, di solito con una lieve perdita di qualità.",
      new_tab_hint:" (si apre in una nuova scheda)",
      copy_email:"Copia indirizzo email",
      contact_more:"Per qualsiasi altra richiesta o informazione:",
      contact_phone_show:"Numero di telefono",
      copy_phone:"Copia numero di telefono",
      copy_done:"Copiato negli appunti",
      footer_place:"© {year} Nicolò Forcolin, Padova, Italia.",
      colophon_note:"Sito personale. Le attività descritte sono presentate a titolo personale.",
      footer_privacy_link:"Informativa privacy",
      privacy_title:"Informativa sulla privacy",
      privacy_intro:"Questo sito utilizza statistiche aggregate delle visite, senza cookie di tracciamento. Raccoglie dati personali solo se mi scrivi dal modulo di contatto.",
      privacy_s1_h:"Titolare del trattamento",
      privacy_s1_pre:"Nicolò Forcolin, Padova, Italia. Per qualsiasi richiesta relativa a questa informativa puoi scrivermi su ",
      privacy_s1_post:".",
      privacy_s2_h:"Statistiche aggregate",
      privacy_s2_p:"Il sito conta le pagine visitate e stima i visitatori unici di ogni giorno con un identificativo pseudonimo che cambia ogni giorno e deriva da indirizzo IP e user agent, che non conservo. Registra in forma aggregata il sito di provenienza (per esempio LinkedIn), senza l’indirizzo completo. Non usa cookie di tracciamento e non segue i visitatori da un giorno all’altro, quindi il segnale Do Not Track o Global Privacy Control non cambia nulla. L’accesso amministrativo usa cookie tecnici di autenticazione. I dati aggregati sono su Upstash Redis.",
      privacy_s3_h:"Log tecnici del server",
      privacy_s3_pre:"Il sito è ospitato su ",
      privacy_s3_post:", che per sicurezza e funzionamento della rete registra in automatico i log tecnici standard di ogni richiesta (ad es. indirizzo IP, user agent, pagina, data e ora). Sono gestiti da Vercel secondo la propria informativa e questo sito non li usa per profilare.",
      privacy_s3b_h:"Base giuridica e conservazione",
      privacy_s3b_p:"Tratto questi dati per il mio legittimo interesse a sapere quante persone visitano il sito e a tenerlo sicuro (art. 6, par. 1, lett. f, GDPR). Le statistiche aggregate si cancellano da sole dopo 90 giorni; i log tecnici sono conservati da Vercel secondo la sua informativa. Vercel e Upstash possono trattare dati anche fuori dallo Spazio economico europeo: le garanzie sono descritte nelle loro informative.",
      privacy_s4_h:"Dati mostrati sul sito",
      privacy_s4_p:"I recapiti (email, Instagram, LinkedIn) nella home sono dati personali dell’autore, mostrati volontariamente per essere contattato: il sito non li raccoglie né li elabora. Le foto della sezione Instagram sono copie ospitate qui, quindi aprendo la pagina il sito non contatta Instagram. Un link verso Instagram porta sul loro servizio, che ha una propria informativa.",
      privacy_s5_h:"I tuoi diritti",
      privacy_s5_p:"Puoi chiedermi accesso, cancellazione, rettifica e opposizione scrivendomi via email o su LinkedIn. Valgono per intero sui messaggi del modulo; per le statistiche, nei limiti in cui si applicano a dati pseudonimi che non posso ricollegare a una persona. Puoi anche presentare reclamo al Garante per la protezione dei dati personali (garanteprivacy.it).",
      privacy_s6_h:"Modifiche a questa informativa",
      privacy_s6_p:"L’informativa si aggiorna se cambiano gli strumenti del sito. Vale sempre la versione pubblicata su questa pagina.",
      privacy_updated:"Ultimo aggiornamento: novembre 2026.",
      page_title_contact:"Contatti | Nicolò Forcolin",
      page_description_contact:"Raccontami che lavoro fate e dove perdete tempo: un modulo per scrivere a Nicolò Forcolin e fissare una chiamata o un caffè.",
      page_title_checklist:"Checklist AI sui documenti aziendali | Nicolò Forcolin",
      page_description_checklist:"Una checklist gratuita in tre pagine per capire se i documenti della tua azienda o PA sono pronti per un assistente AI: dati, riservatezza, test, validazione e ritorno.",
      contact_title:"Prendiamoci un caffè",
      contact_lead:"Raccontami che lavoro fate e dove perdete tempo ogni giorno. Leggo io ogni messaggio e ti rispondo per fissare una chiamata o un caffè. Se l’AI non serve, te lo dico.",
      contact_name:"Nome e cognome",
      contact_email:"Email",
      contact_org:"Azienda o ente",
      contact_kind:"Tipo di organizzazione",
      contact_kind_none:"Scegli",
      contact_kind_pa:"Pubblica amministrazione",
      contact_kind_pmi:"PMI",
      contact_kind_pro:"Libero professionista",
      contact_kind_other:"Altro",
      contact_phone:"Telefono, se preferisci una chiamata",
      contact_message:"Che lavoro fate e dove perdete tempo",
      contact_message_hint:"Bastano poche righe: cosa fate, quale attività porta via più tempo, quali strumenti usate oggi.",
      contact_err_name:"Scrivi il tuo nome.",
      contact_err_email:"Serve un indirizzo email valido.",
      contact_err_phone:"Controlla il numero di telefono.",
      contact_err_message:"Scrivi almeno qualche riga.",
      contact_privacy_pre:"Uso questi dati solo per risponderti e li cancello dopo 12 mesi.",
      contact_send:"Invia la richiesta",
      contact_status_sending:"Invio in corso…",
      contact_status_ok:"Messaggio ricevuto. Ti rispondo all’indirizzo che hai indicato.",
      contact_status_invalid:"Controlla i campi segnati.",
      contact_status_rate:"Oggi da questa rete sono già arrivati diversi messaggi. Riprova domani o scrivimi via email.",
      contact_status_error:"Il messaggio non è partito. Riprova tra poco o scrivimi via email.",
      privacy_form_h:"Modulo di contatto",
      privacy_form_p:"Se mi scrivi dalla pagina Contatti, salvo nome, email, azienda o ente, tipo di organizzazione, telefono (se lo indichi), testo del messaggio, data e lingua della pagina. Li uso solo per risponderti, su tua richiesta (art. 6, par. 1, lett. b, GDPR). Sono su Upstash Redis, li leggo solo io e non li cedo. Si cancellano dopo 12 mesi, o prima se me lo chiedi. Per limitare lo spam conto i messaggi inviati in un giorno con un identificativo pseudonimo ricavato dall’indirizzo IP, cancellato dopo 24 ore. Ogni messaggio mi arriva per intero anche su Telegram, sul mio account personale; Telegram può trattare i dati fuori dallo Spazio economico europeo, secondo la sua informativa, e cancello il messaggio inoltrato entro gli stessi 12 mesi.",
      hero_cta2:"Progetti e iniziative",
      hero_checklist:"Scarica la checklist gratuita",
      home_cl_t:"Checklist AI sui documenti aziendali",
      cl_title:"La checklist in 5 mosse per portare l’AI sui documenti aziendali",
      cl_lead:"Per non buttare via budget e tenere i dati al sicuro. Sono i passaggi che uso nei miei progetti, raccolti in tre pagine.",
      cl1_t:"I dati sono pronti?",
      cl1_d:"Un assistente AI è affidabile quanto i documenti che consulta.",
      cl2_t:"Dove finiscono i dati?",
      cl2_d:"Cloud o modello in locale: si sceglie in base alla riservatezza.",
      cl3_t:"Il test delle 20 domande",
      cl3_d:"Come provare lo strumento con domande vere prima di darlo ai colleghi.",
      cl4_t:"Chi valida le risposte?",
      cl4_d:"L’AI propone, il professionista verifica.",
      cl5_t:"Il calcolo del ritorno",
      cl5_d:"Come misurare se stai davvero risparmiando tempo.",
      lead_consent:"Accetto che Nicolò Forcolin usi la mia email per darmi accesso alla checklist e per sapere chi l’ha scaricata.",
      lead_err_consent:"Serve il consenso per scaricare la checklist.",
      lead_note:"Nessuna newsletter. Il PDF si scarica dopo l’invio, non arriva per email.",
      lead_send:"Scarica la checklist",
      lead_status_sending:"Un attimo…",
      lead_status_ok:"Grazie. La checklist si sta scaricando.",
      privacy_lead_p:"Se chiedi la checklist, salvo l’indirizzo email, la data e la lingua della pagina, con il consenso che dai spuntando la casella (art. 6, par. 1, lett. a, GDPR). Li uso per darti accesso alla checklist e per sapere chi l’ha scaricata. Dopo l’invio il PDF si scarica dal browser: non verifico l’indirizzo e non ti scrivo per mandartelo. Sono nello stesso archivio dei messaggi del modulo, si cancellano dopo 12 mesi, o prima se me lo chiedi. La richiesta mi arriva anche su Telegram, sul mio account personale; Telegram può trattare i dati fuori dallo Spazio economico europeo, secondo la sua informativa, e cancello la notifica entro gli stessi 12 mesi. Non ti iscrivo a nessuna newsletter.",
      ts1_q:"Sappiamo quali strumenti AI usano le persone in azienda, anche quelli non approvati.",
      ts1_2:"Abbastanza",
      ts1_3:"Sì, con un elenco aggiornato",
      ts2_q:"Esiste una regola scritta sui dati che si possono inserire negli strumenti AI.",
      ts2_1:"Esiste ma non è nota a tutti",
      ts2_2:"Sì, ed è nota alla maggior parte delle persone",
      ts2_3:"Sì, e viene applicata e controllata",
      ts3_q:"Sappiamo dove vengono elaborati i dati quando usiamo un modello AI.",
      ts3_2:"Per la maggior parte dei casi",
      ts3_3:"Sì, per ogni caso d’uso",
      ts4_q:"Abbiamo valutato rischi e obblighi (GDPR, AI Act) per almeno un caso d’uso.",
      ts4_1:"Ci stiamo pensando",
      ts4_2:"Per un caso, in modo informale",
      ts4_3:"Sì, con una valutazione documentata",
      ts5_q:"Le persone sono formate sui limiti dell’AI, come gli errori plausibili ma falsi.",
      ts5_1:"Solo alcuni",
      ts5_2:"Sì, a una parte del team",
      ts5_3:"Sì, con formazione periodica",
      ts6_q:"Abbiamo almeno un caso in cui il risparmio di tempo è stato misurato.",
      ts6_1:"Ne abbiamo una stima",
      ts6_2:"Sì, misurato su un processo",
      ts6_3:"Sì, misurato e confrontato con il prima",
      ts7_q:"È chiaro chi risponde delle decisioni prese con il supporto dell’AI.",
      ts7_2:"Sì, per la maggior parte dei casi",
      ts7_3:"Sì, con ruoli scritti",
      ts8_q:"Verifichiamo gli output dell’AI prima di usarli con clienti o in documenti ufficiali.",
      ts8_1:"A volte",
      ts8_2:"Quasi sempre",
      ts8_3:"Sì, con una checklist di controllo",
      page_title_test:"Quanto è pronta la tua organizzazione all’AI | Nicolò Forcolin",
      page_description_test:"Otto affermazioni, circa due minuti: un’indicazione su strumenti, dati, regole, formazione e controlli sull’AI nella tua organizzazione.",
      ts_title:"Quanto è pronta la tua organizzazione all’AI?",
      ts_lead:"Otto affermazioni, circa due minuti. Rispondi pensando alla situazione reale, non a quella che vorresti.",
      ts_no:"No",
      ts_partly:"In parte",
      ts_err:"Rispondi a tutte le otto affermazioni.",
      ts_send:"Vedi il risultato",
      ts_b1_t:"Fase iniziale",
      ts_b1_d:"Parti da un inventario: quali strumenti usano le persone e con quali dati. Senza questo punto, le regole non hanno a cosa applicarsi.",
      ts_b2_t:"In costruzione",
      ts_b2_d:"Hai già alcuni tasselli. Il passo successivo è fissare regole chiare su dati e responsabilità e verificarle su un caso reale.",
      ts_b3_t:"Avanzata",
      ts_b3_d:"Le basi ci sono. Conviene consolidare il monitoraggio e la formazione continua, e misurare i risultati nel tempo.",
      ts_note:"Questo test dà un’indicazione generale e non sostituisce una valutazione legale o tecnica.",
      ts_note_link:"Se vuoi confrontarti, scrivimi",
      page_title_method:"Come lavoro | Nicolò Forcolin",
      page_description_method:"Consulenza AI, sistemi AI, formazione e governance: cosa ottieni, come si parte e cosa non faccio.",
      cw_title:"Come lavoro",
      cw_lead:"Quattro aree di lavoro, per PA, imprese e professionisti. Si parte sempre da un problema concreto e da un caso solo.",
      cw_get:"Cosa ottieni.",
      cw1_get:"Un elenco dei punti in cui l’AI può far risparmiare tempo e di quelli dove non serve, prima di spendere in tecnologia.",
      cw2_get:"Un assistente che risponde sui documenti dell’azienda indicando le fonti, provato con domande vere prima di darlo ai colleghi.",
      cw3_get:"Incontri di gruppo e individuali sugli strumenti che usate già, finché le persone li usano in autonomia.",
      cw4_get:"Indicazioni su quali dati possono uscire, quali strumenti adottare e cosa tenere nell’infrastruttura, con prove su modelli in locale quando serve.",
      cw_steps_t:"Come si parte",
      cw_not_t:"Cosa non faccio",
      cw_not1:"Pareri legali o di conformità. Su GDPR e AI Act indico i punti da verificare, la valutazione spetta a un legale.",
      cw_not2:"Vendita di strumenti o licenze. Non prendo provvigioni dai fornitori, consiglio quello che serve al caso.",
      cw_not3:"Certificazioni o attestati di conformità.",
      cw_cta:"Prendiamoci un caffè",
      page_title_aiuse:"Come uso l’AI in questo sito | Nicolò Forcolin",
      page_description_aiuse:"Dove entra l’AI nel sito: codice, revisione dei testi e traduzioni. Nessun dato dei visitatori viene inviato a servizi di AI.",
      au_title:"Come uso l’AI in questo sito",
      au_lead:"Lavoro con l’AI ogni giorno, anche su questo sito. Qui scrivo dove entra e dove no.",
      au1_t:"Codice",
      au1_p:"Pagine, stili e script sono scritti con Claude Code, un assistente AI per la programmazione, su mie richieste. Prima di ogni pubblicazione il codice passa da test automatici.",
      au2_t:"Testi",
      au2_p:"I testi in italiano li scrivo io. Uso l’AI per correzioni e riformulazioni, che rivedo prima di pubblicarle.",
      au3_t:"Traduzioni",
      au3_p:"Le versioni in inglese e in cinese sono tradotte con l’AI a partire dal testo italiano.",
      au4_t:"Dati di chi visita",
      au4_p:"Nessun dato dei visitatori viene inviato a servizi di AI. Le statistiche sono aggregate e senza cookie di tracciamento. Il test di prontezza all’AI si calcola nel browser e non invia le risposte.",
      au4_more:"Cosa raccolgo con il modulo e con la checklist è descritto nell’informativa.",
      footer_ai_link:"Come uso l’AI",
      home_test_link:"Fai il test di prontezza all’AI",
      home_how_link:"Cosa ottieni e cosa non faccio",
      stats_src:"Come sono misurati. 36 colleghi affiancati su loro richiesta, in gruppo e uno a uno. 80 risposte corrette su 100 domande di prova, con modelli eseguiti in locale. 75% dai tempi indicati dagli operatori nei feedback raccolti per un anno: da 60 a 15 minuti per gestire una criticità.",
      sec_localai_title:"AI in locale",
      for_whom_label:"Per chi",
      for_whom_text:"Aziende, PMI, professionisti e pubbliche amministrazioni che vogliono tenere i dati sotto controllo: ho testato modelli AI in locale su domande specifiche e dataset dedicati, e ne racconto risultati e limiti.",
      for_whom_text2:"Chi guida la trasformazione digitale: in InfoCamere sono partito dalle esigenze operative, ho lanciato un assistente AI che risponde dai documenti aziendali e lo miglioro con i riscontri degli utenti. Ho affiancato anche colleghi di altre Unità.",
      for_whom_text3:"Chi lavora su progetti internazionali: consulenza AI al CEO e candidatura a un concorso tecnologico in Cina.",
      for_whom_link:"AI in locale",
      for_whom_profile:"Google Developer",
      sec_lavori:"Progetti",
      sec_apps:"App",
      apps_label:"Uso personale",
      app5_link:"Vedi METER",
      app5_title:"METER",
      app5_meta:"Web app privata",
      home_app5_d:"I miei ascolti su Spotify raccontati in un recap degli ultimi due mesi.",
      app5_desc:"Tiene la memoria di quello che ascolto. Dai dati di Spotify e dai miei giudizi fa il recap degli ultimi due mesi, raccontato da Jessica, con la gatta Petra che si muove a tempo di musica. I conti sono scritti nel codice, senza intelligenza artificiale.",
      app5_cap1:"Il recap",
      app5_alt:"Schermata di METER: il recap di Jessica con ascolti, brani e artisti, il lettore e la gatta Petra.",
      app5_cap2:"Gli artisti più ascoltati",
      app5_alt2:"Schermata di METER: gli artisti più ascoltati nelle ultime quattro settimane.",
      app5_cap3:"I brani più ascoltati",
      app5_alt3:"Schermata di METER: la classifica dei brani più ascoltati.",
      app6_link:"Vedi NotPoor",
      app6_title:"NotPoor",
      app6_meta:"App Android",
      home_app6_d:"Spese, entrate, risparmi e chilometri, con i dati solo sul telefono.",
      app6_desc:"Tiene sotto controllo spese, entrate, risparmi e chilometri dell’auto. Tutto resta nel telefono.",
      app6_cap1:"Le spese del mese",
      app6_alt:"Schermata di NotPoor: le spese del mese e quanto resta.",
      app6_cap2:"Il riepilogo",
      app6_alt2:"Schermata di NotPoor: il riepilogo delle spese con i grafici.",
      app6_cap3:"I risparmi",
      app6_alt3:"Schermata di NotPoor: i risparmi e l’obiettivo.",
      apps_lead:"Le app che ho creato per uso personale. Le schermate sono di esempio, con dati inventati.",
      area_app_d:"Le app che ho creato per uso personale.",
      app1_link:"Vedi App Turni",
      app2_link:"Vedi Atelier",
      app3_link:"Vedi la dashboard",
      app4_link:"Vedi Agenti",
      page_title_apps:"App | Nicolò Forcolin",
      page_description_apps:"Le app create da Nicolò Forcolin: turni, guardaroba, dashboard di casa e agenti AI. Schermate di esempio.",
      app1_title:"App Turni",
      app1_meta:"App Android",
      app1_desc:"Mostra i turni di oggi e dei giorni successivi, con un widget nella schermata home e la sincronizzazione con Google Calendar. Dietro c’è Google Apps Script, che legge un foglio e aggiorna il calendario.",
      app2_title:"Atelier",
      app2_meta:"Web app personale",
      app2_desc:"Un guardaroba digitale: riconosce i capi dalle fotografie con l’API di OpenAI, propone un outfit per la giornata in base a stagione, impegni e capi lavati, e salva i dati su Google Drive.",
      app3_title:"Dashboard Condominio",
      app3_meta:"Web app privata",
      app3_desc:"Una dashboard per seguire pagamenti, assemblee e comunicazioni del condominio. Legge Gmail e Google Calendar in sola lettura, conserva solo i dati essenziali e li cifra prima di salvarli.",
      app1_alt:"Schermata di App Turni: il turno di oggi in evidenza e l’elenco dei giorni successivi.",
      app2_alt:"Schermata di Atelier: l’ingresso, con il pulsante per aprire il guardaroba.",
      app3_alt:"Schermata della dashboard: prossima scadenza, riepilogo e ultime comunicazioni.",
      app1_cap1:"Il turno di oggi e la settimana",
      app1_cap2:"Il mese",
      app1_alt2:"Schermata di App Turni: il calendario del mese con i turni di ogni giorno.",
      app1_cap3:"La squadra",
      app1_alt3:"Schermata di App Turni: chi è di turno nella squadra.",
      app2_cap1:"La schermata d’ingresso",
      app2_cap2:"Il guardaroba per categoria",
      app2_alt2:"Schermata di Atelier: il guardaroba con i filtri per categoria e le schede dei capi.",
      app2_cap3:"Il calendario",
      app2_alt3:"Schermata di Atelier: il calendario della settimana con i capi scelti per oggi.",
      app3_cap1:"La home con la prossima scadenza",
      app3_cap2:"I pagamenti",
      app3_alt2:"Schermata della dashboard: le scadenze di pagamento, in arrivo e superate.",
      app3_cap3:"Le assemblee",
      app3_alt3:"Schermata della dashboard: la prossima assemblea, quelle in programma e lo storico.",
      app4_title:"Agenti",
      app4_meta:"App Android",
      app4_desc:"Raccoglie gli agenti AI che uso, uno per attività, ognuno in un file di testo. Dall’app se ne crea uno al volo, oppure si riprende uno già in uso per altro e lo si modifica al momento. Ogni agente può avere una memoria propria, documenti allegati, anche da Google Drive, e l’agenda del calendario, e più agenti si mettono in sequenza: l’uscita di uno passa al successivo. Un widget nella schermata home li mostra e, con un tocco, manda l’agente scelto all’app AI che preferisci. I contesti raggruppano gli agenti e si duplicano per riusarli altrove.",
      app4_alt:"Schermata di Agenti: l’elenco degli agenti del contesto Personale, con il pulsante per aggiungerne uno.",
      app4_cap1:"Gli agenti del contesto attivo",
      app4_alt2:"Schermata di Agenti: le istruzioni dell’agente Codice, il campo per la richiesta e il pulsante per inviarlo a un’app AI.",
      app4_cap2:"Un agente pronto da inviare",
      app4_alt3:"Widget di Agenti nella schermata home: l’elenco degli agenti del contesto attivo.",
      app4_cap3:"Il widget nella schermata home",
      home_app1_d:"App Android che mostra i turni di oggi e dei giorni successivi, con un widget nella schermata home. Si sincronizza con Google Calendar.",
      home_app2_d:"Un guardaroba digitale che riconosce i capi dalle fotografie e propone l’outfit del giorno in base a stagione, impegni e capi lavati.",
      home_app3_d:"Una dashboard che raccoglie pagamenti, assemblee e comunicazioni del condominio. Legge Gmail e Google Calendar in sola lettura.",
      home_app4_d:"I miei agenti AI, da inviare con un tocco all’app AI che preferisco.",
      sec_other:"Altre iniziative",
      c1_status_ic:"InfoCamere, in produzione dal 2026",
      c2_status_ic:"InfoCamere, sperimentazione conclusa nel 2026",
      club_desc:"Community professionale dedicata a relazioni rispettose e a una leadership gentile.",
      c1_summary:"Ho unificato due sistemi RAG già funzionanti in un unico punto di accesso, con più fonti aziendali collegate. Gli utenti scrivono la domanda come la direbbero a un collega: la risposta mette prima ciò che serve subito, poi possibili cause, procedure, casi simili e i link alle fonti.",
      c2_summary:"Su 100 domande di prova, 80 risposte erano corrette e le risposte miglioravano rispetto ai modelli di partenza, un ottimo risultato per un test. In produzione si vorrebbe un risultato deterministico, 100 su 100. Sono osservazioni su un campione piccolo, non una misura di accuratezza valida in generale. Era un test e per ora si è scelto di non portarlo avanti.",
      c2_unpub:"Alcuni dati del test non sono pubblicabili e non compaiono qui.",
      case_results_label:"Risultati e limiti",
      case_problem_label:"Obiettivo",
      case_solution_label:"Cosa ho fatto",
      case_learning_label:"Cosa ho imparato",
      case1_title:"RAG aziendale",
      c1_status:"In produzione dal 2026",
      case_fact_status:"Stato",
      case_fact_users:"Chi lo usa",
      case_fact_users_v:"14 utenti: il Responsabile e 13 suoi collaboratori",
      c1_problem:"Ridurre il tempo per ricostruire il contesto di un problema, partendo da informazioni sparse tra strumenti diversi e con costi contenuti.",
      c1_impact:"Un assistente AI (RAG) che risponde alle domande dei team usando i documenti dell’azienda, con le fonti a vista. Gestisce più in fretta i problemi operativi e le analisi del middle management.",
      c1_learning:"Dopo il lancio, alcuni utenti continuavano a cercare a mano. Sono emersi rallentamenti e lacune nei dati: uno strumento che funziona non basta. Ho lavorato sul manuale d’uso e parlando direttamente con gli utenti. Prima di estendere un assistente così servono fonti affidabili e istruzioni chiare su come usarlo.",
      case2_title:"Sperimentazione AI in locale",
      case2_short:"AI in locale",
      c2_status:"Sperimentazione conclusa nel 2026",
      site_title:"Questo sito",
      site_status:"Online",
      site_desc:"Il sito è sviluppato con Claude Code, l’assistente AI di Anthropic per il codice. Struttura, testi e scelte grafiche sono miei e ne rivedo il risultato a ogni modifica; l’AI scrive il codice e i test.",
      c2_problem:"Un test interno e informale per valutare modelli specializzati su domande relative a InfoCamere. Gli obiettivi: più controllo sui dati, costi potenzialmente più bassi e meno dipendenza da fornitori esterni.",
      c2_solution:"Ho scelto su Hugging Face Llama 3.1 8B, Gemma 2B, Gemma 4 E2B e Gemma 4 31B, di dimensioni diverse (da 2 a 31 miliardi di parametri). Con dataset specifici preparati insieme a un top manager li ho addestrati ulteriormente (fine-tuning con Unsloth e LoRA) su Google Colab, con PC, account e dati aziendali, poi li ho fatti girare in locale con Ollama.",
      c2_learning:"L’addestramento ha migliorato le risposte sui temi provati. 80 su 100 è un ottimo risultato per un test, ma in produzione si vorrebbe un risultato deterministico, 100 su 100. Per portarlo in uso servirebbero prove ripetibili, criteri di accettazione stabiliti prima e una verifica delle risposte sulle fonti.",
      dabo_title:"DABO, consulenza e candidatura internazionale",
      dabo_desc:"Consulenza al CEO di DABO, poi nel team per la candidatura a “Sprint Forward in Golden Boots Innovation & Entrepreneurship Competition” al Saichuang Weilai (SCWL) Southeast Asia InnoTech Center, in Cina. Il percorso si è fermato alla tappa internazionale di Singapore, il 12 settembre 2026.",
      c2_lead:"Un test su modelli AI aperti, addestrati su domande specifiche e usati in locale, senza inviare dati all’esterno.",
      advisory_label:"Advisory esterna",
      community_label:"Community",
      club_title:"Club degli Uomini Gentili",
      case_flow_label:"Come si è evoluto",
      page_title_rag:"RAG aziendale | Nicolò Forcolin",
      page_description_rag:"Un assistente AI che risponde dai documenti dell’azienda e cita le fonti, per gestire più in fretta problemi operativi e analisi del middle management. In produzione dal 2026.",
      page_title_local:"Sperimentazione AI in locale | Nicolò Forcolin",
      page_description_local:"Un test su modelli AI aperti (Llama, Gemma), addestrati su domande specifiche e usati in locale con Ollama, senza inviare dati all’esterno.",
      home_ig_note:"Copie ospitate su questo sito, con le visualizzazioni di novembre 2026.",
      ig_views:"visualizzazioni",
      ig_alt1:"Una strada di Bruxelles vista dall’alto, con una chiesa sullo sfondo e un cielo nuvoloso.",
      ig_alt2:"Ritratto di Nicolò Forcolin su fondo arancione, con giacca di pelle e dolcevita nero.",
      ig_alt3:"Una terrazza di sera con tavoli bianchi, lanterne accese e cuscini blu.",
      page_title_projects:"Progetti e iniziative | Nicolò Forcolin",
      page_description_projects:"I progetti AI e le iniziative di consulenza, formazione e community di Nicolò Forcolin.",
      note_title:"Note",
      note_lead:"Cosa penso dell’AI nelle organizzazioni, partendo da quello che vedo funzionare e da quello che no.",
      note_all:"Tutte le note",
      recog_title:"Interventi e riconoscimenti",
      events_title:"Eventi",
      rec1_t:"Invitato",
      rec1_d:"Partecipo come ospite all’open lesson «AI and Beyond» su AI, storytelling e negoziazione, a Rovigo il 22 dicembre 2026, a cura di Filippo Martini, Faculty Member presso Bologna Business School e docente a contratto all’Università di Ferrara.",
      rec2_t:"Relatore",
      rec2_d:"Incontri interni a InfoCamere sull’AI, per condividere l’esperienza sul campo.",
      rec3_t:"Social Ambassador",
      rec3_d:"InfoCamere, dal 2025: promuovo la cultura digitale e condivido l’esperienza maturata nel lavoro.",
      rec4_t:"Progetto AI aziendale",
      rec4_d:"Selezionato grazie al RAG come uno dei 6 dipendenti InfoCamere nel progetto di soluzioni AI aziendali.",
      rec5_t:"Advisory al CEO",
      rec5_d:"DABO: consulenza al CEO, poi nel team per la candidatura a un tech contest cinese, “Sprint Forward in Golden Boots Innovation & Entrepreneurship Competition”.",
      recog_photo_alt:"Nicolò Forcolin in ufficio",
      recog_photo_t:"In ufficio",
      recog_photo_cap:"Prima di presentarlo a clienti esterni dell’azienda.",
      recog_photo2_alt:"Nicolò Forcolin con colleghi e colleghe che tengono un grande telo rosso davanti allo schermo di IC Talks",
      recog_photo2_cap:"Da Social Ambassador alla giornata contro la violenza sulle donne, 25 novembre 2026.",
      recog_photo3_alt:"Nicolò Forcolin con Maria Elena Boschi all’evento di Firenze",
      recog_photo3_t:"Evento Italia Viva a Firenze",
      recog_photo3_cap:"2–4 ottobre 2026, con Maria Elena Boschi. Ero del gruppo «Meritare l’Europa»: tre giorni di incontri e confronto su Europa, istituzioni, economia, lavoro, tecnologia e società.",
      nt_sources:"Fonti",
      nt_date:"29 novembre 2026",
      nt_min:"2 minuti di lettura",
      home_notes_title:"Note",
      page_title_note:"Note | Nicolò Forcolin",
      page_description_note:"Cosa penso dell’AI nelle organizzazioni, partendo da quello che vedo funzionare e da quello che no.",
      nt1_t:"Prima i dati, poi il RAG",
      nt1_d:"Un RAG serve dove c’è caos documentale, ma funziona solo se i dati sono validi. La pulizia viene prima.",
      nt1_lead:"Un RAG serve soprattutto dove c’è caos documentale. Ma funziona solo se i dati sono validi, quindi la pulizia di dati e fonti viene prima di tutto il resto.",
      nt1_h1:"Dove fa la differenza",
      nt1_p1:"Informazioni sparse tra strumenti diversi, documenti in più versioni, problemi che richiedono tempo solo per ricostruire il contesto. Con il RAG aziendale che ho lanciato in InfoCamere, gestire un problema richiede 15 minuti invece di un’ora, e l’analisi dopo un problema 2 ore invece di mezza giornata o una giornata.",
      nt1_h2:"Cosa è stato il lavoro vero",
      nt1_p2:"Ho unificato due sistemi RAG già funzionanti in un unico punto di accesso. La parte più lunga è stata reperire e pulire dati e fonti, prima di costruire le risposte. Un RAG non sa quale documento è quello giusto: se le fonti si contraddicono, l’assistente cita le une e le altre con la stessa sicurezza.",
      nt1_h3:"Cosa è successo dopo il lancio",
      nt1_p3:"Alcuni utenti continuavano a cercare a mano. Sono emersi rallentamenti e lacune nei dati: uno strumento che funziona non basta. Ho lavorato sul manuale d’uso e parlando direttamente con gli utenti. Chi lo usava ne è stato così soddisfatto che anche chi non lo usava l’ha visto in mano ai colleghi e l’ha provato.",
      nt1_h4:"Prima di estenderlo",
      nt1_p4:"Servono fonti affidabili e istruzioni chiare su come usarlo. Quando le fonti sono in ordine, a volte basta già una buona ricerca e il RAG non serve.",
      page_title_notedati:"Prima i dati, poi il RAG | Nicolò Forcolin",
      page_description_notedati:"Un RAG serve dove c’è caos documentale, ma funziona solo se i dati sono validi. La pulizia viene prima.",
      nt2_t:"AI locale e cloud nella PA",
      nt2_d:"Nella PA si usano sistemi ibridi. Cosa resta in casa, cosa va sul cloud e cosa ho visto da vicino.",
      nt2_lead:"Nella pubblica amministrazione si usano sistemi ibridi, che combinano cloud e locale. Scegliere solo l’uno o solo l’altro è raro.",
      nt2_h1:"Come si divide",
      nt2_p1:"I dati sensibili e le attività di ogni giorno stanno su modelli locali o su server regionali gestiti in proprio, come nel modello del cloud federato territoriale. Il cloud qualificato si usa per i carichi più pesanti.",
      nt2_h2:"Cosa vedo da vicino",
      nt2_p2:"Dalla mia esperienza e da quanto InfoCamere dichiara pubblicamente, i servizi in cloud computing vengono erogati soprattutto attraverso l’infrastruttura tecnologica propria, con sede operativa a Padova. L’AI in locale, per ora, esiste solo come test.",
      nt2_h3:"Un test già ibrido",
      nt2_p3:"Ho provato modelli aperti (Llama e Gemma) addestrati su domande specifiche di InfoCamere. L’addestramento è avvenuto su Google Colab, quindi in cloud, e l’esecuzione in locale con Ollama, senza mandare documenti all’esterno. Su 100 domande di prova, 80 risposte erano corrette, un ottimo risultato per un test. In produzione però si vorrebbe un risultato deterministico, 100 su 100. Era un test, e per ora si è scelto di non portarlo avanti.",
      nt2_h4:"La prima scelta riguarda i dati",
      nt2_p4:"Prima dei modelli viene una decisione sui dati: per ogni tipo di dato e di attività, dove può stare e cosa può uscire dall’organizzazione. Le linee guida AgID sull’IA nella PA vanno in questa direzione: scelte da valutare in base al rischio.",
      page_title_notecloud:"AI locale e cloud nella PA | Nicolò Forcolin",
      page_description_notecloud:"Nella PA si usano sistemi ibridi. Cosa resta in casa, cosa va sul cloud e cosa ho visto da vicino.",
      nt3_t:"La potenza è nulla senza controllo",
      nt3_d:"I benchmark mostrano la potenza di un modello. Chi lo usa decide com’è nel quotidiano.",
      nt3_lead:"Chi usa lo strumento decide com’è nel quotidiano. I benchmark mostrano la potenza di un modello. Lo slogan Pirelli del 1994 vale anche qui: «La potenza è nulla senza controllo».",
      nt3_h1:"Cosa dicono i benchmark",
      nt3_p1:"Misurano quanto un modello è capace su compiti standard. Servono per scegliere tra modelli. Non dicono se un assistente aiuta le persone a lavorare. Nel mio test sull’AI in locale, 80 risposte corrette su 100 domande di prova sono un ottimo risultato. Per un servizio in produzione però serve il controllo: un risultato deterministico, 100 su 100.",
      nt3_h2:"Cosa dicono gli studi",
      nt3_p2:"Gli studi su chatbot e assistenti aziendali indicano che i benchmark non bastano a prevedere quanto chi li usa sia soddisfatto, e che il feedback esplicito è raro: la soddisfazione non emerge se non la si cerca.",
      nt3_h3:"Cosa ho visto io",
      nt3_p3:"Ho misurato la soddisfazione con feedback quantitativi interni degli utenti, raccolti per un anno sui casi gestiti in quel periodo. Per il RAG aziendale hanno detto che le risposte sono corrette e collegano lo storico dei problemi passati. Oggi lo usa un’intera Unità Operativa insieme al suo Responsabile: 14 utenti, fino a 15 domande al giorno. Ne sono stati così soddisfatti che anche chi non lo usava l’ha visto in mano ai colleghi e l’ha provato. Quel passaparola, più di un punteggio, mi ha detto che funzionava.",
      page_title_notepotenza:"La potenza è nulla senza controllo | Nicolò Forcolin",
      page_description_notepotenza:"I benchmark mostrano la potenza di un modello. Chi lo usa decide com’è nel quotidiano.",
      nt4_t:"Prima di dare accesso a un agente AI",
      nt4_d:"Cosa guardare in un agente che lavora al posto tuo su posta, chat e documenti: permessi, approvazioni, dove vanno i dati.",
      nt4_lead:"Un agente AI può leggere, scrivere e a volte agire al posto tuo su posta, chat e documenti. Prima di dargli accesso conviene sapere cosa può fare, chi approva e dove finiscono i dati. Come esempio uso Open Executive, un progetto open source. Questa nota si basa sul suo README, non su una prova.",
      nt4_date:"6 dicembre 2026",
      nt4_see:"Sui dati ho scritto di più nella nota",
      nt4_hd:"Che dati ci sono",
      nt4_pd:"Prima dell’agente servono i dati. Bisogna capire quali sono, come sono messi e se esistono davvero, o si sono persi perché qualcuno è andato in pensione. Un agente lavora su ciò che trova: se la conoscenza stava nella testa di chi se n’è andato, non c’è nulla da collegare.",
      nt4_h1:"Cosa può leggere e scrivere",
      nt4_p1:"Il README dichiara che Open Executive si collega a posta, chat e archivi di documenti, e ha una modalità «As you» che scrive email dalla casella dell’utente e ne invia alcune da sola. Per ogni strumento collegato bisogna sapere cosa legge, se può solo preparare o anche eseguire, e se può cancellare.",
      nt4_h2:"Chi approva",
      nt4_p2:"Il progetto prevede tre livelli di approvazione, «Careful», «Balanced» e «Hands-off», e regole per importo e persona. Le azioni da approvare finiscono su una scheda «Needs you». Un livello permissivo sposta la responsabilità sull’utente: si parte dal più prudente e si allarga solo dopo aver visto cosa fa.",
      nt4_h3:"Dove vanno i dati",
      nt4_p3:"Ciò che l’agente legge arriva al fornitore del modello come parte dei prompt. Il README avverte che i server compatibili ospitati ricevono tutti i dati elaborati. Per i dati di un’azienda o di una PA questo si decide prima, non dopo. Conta anche quanto l’agente ricorda: per le note sulle persone il README indica 90 giorni di default.",
      nt4_h4:"Come si controlla e si ferma",
      nt4_p4:"Senza un segreto condiviso l’endpoint MCP del progetto resta aperto: la configurazione dell’accesso fa parte del lavoro. Serve poi poter vedere cosa ha fatto l’agente e fermarlo subito. Se manca uno di questi due passaggi, l’agente non è pronto per ricevere accessi.",
      page_title_noteagenti:"Prima di dare accesso a un agente AI | Nicolò Forcolin",
      page_description_noteagenti:"Cosa guardare in un agente che lavora al posto tuo su posta, chat e documenti: permessi, approvazioni, dove vanno i dati.",
      nt5_t:"Quali fonti collegare a un RAG",
      nt5_d:"Da dove partire, quali tipi di fonte collegare e come tenerle allineate, partendo da un RAG aziendale in produzione.",
      nt5_lead:"Un RAG risponde bene quanto sono buone le fonti che legge. Scegliere quali collegare, e in che ordine, è metà del lavoro. Qui racconto come l’ho fatto nel RAG aziendale.",
      nt5_date:"6 dicembre 2026",
      nt5_h1:"Da due raccolte",
      nt5_p1:"Sono partito da due raccolte consultate separatamente: la documentazione e lo storico delle criticità. Due sistemi RAG, uno per ciascuna, poi l’unificazione in un solo punto di accesso con più fonti collegate.",
      nt5_h2:"Che tipi di fonte",
      nt5_p2:"Oggi l’assistente consulta quattro tipi di contenuto: ticket, inventario, documenti e procedure. Ciascuno serve a una cosa diversa: i ticket raccontano cosa è già successo, le procedure cosa fare.",
      nt5_h3:"Solo contenuti autorizzati",
      nt5_p3:"L’assistente legge solo contenuti aziendali autorizzati e ogni risposta cita le fonti, così chi legge può controllare. I documenti sono divisi in porzioni per paragrafo, lunghezza e sezione. Oggi la ricerca funziona per parole; la ricerca per significato è in lavorazione.",
      nt5_h4:"Tenerle allineate",
      nt5_p4:"Le fonti si aggiornano tutte insieme. Se due fonti dicono cose diverse, l’assistente cita le une e le altre con la stessa sicurezza: per questo la pulizia viene prima di collegare.",
      page_title_notefonti:"Quali fonti collegare a un RAG | Nicolò Forcolin",
      page_description_notefonti:"Da dove partire, quali tipi di fonte collegare e come tenerle allineate, partendo da un RAG aziendale in produzione.",
      projects_lead:"I progetti AI che seguo e le iniziative di consulenza, formazione e community che li accompagnano.",
      c1_lead:"Un assistente AI che risponde dai documenti dell’azienda e cita le fonti, per gestire più in fretta i problemi operativi e le analisi del middle management.",
      project_read:"Leggi il progetto",
      page_title_privacy:"Informativa sulla privacy | Nicolò Forcolin",
      page_description_privacy:"Informativa sulla privacy del sito personale di Nicolò Forcolin: statistiche aggregate senza cookie di tracciamento e dati raccolti solo dal modulo di contatto.",
    },
    en: {
      areas_title:"Where we work together",
      area1_t:"AI advisory",
      area1_d:"Identifying where artificial intelligence can create value, before investing in technology.",
      area2_t:"AI systems",
      area2_d:"Building intelligent assistants that consult the company’s documents and return verifiable answers.",
      home_rag_res_k:"15 minutes",
      home_rag_res_v:"to handle operational issues with the RAG, against 60 minutes before.",
      area2_res2_k:"2 hours",
      area2_res2_v:"for post-event handling, instead of half a day or a full day.",
      area3_t:"Training",
      area3_d:"Bringing artificial intelligence into everyday work, building skills and independence.",
      area3_res_k:"36 professionals",
      area3_res_v:"supported through one-to-one and group sessions.",
      area4_t:"Governance",
      area4_d:"Assessing which technologies to adopt, which data to protect and which solutions to keep within the company’s infrastructure.",
      home_local_res_k:"80 correct answers",
      area4_res_v:"out of 100 test questions, with AI models run inside the organization.",
      home_all_projects:"All projects",
      home_career_title:"My experience",
      home_career_link:"Read about my experience",
      local_how_privacy:"Requests are processed locally, without sending data outside.",
      local_hw:"The models ran on a company laptop, without a dedicated graphics card.",
      local_colab:"Fine-tuning and quantization, with Unsloth, took place on Google Colab: a service that lends RAM, GPUs, TPUs and vCPUs in the cloud, on physical hardware owned by Google and shared with other users.",
      local_flow_aria:"Stages of the experiment",
      local_how_note:"The three stages: data, models, local execution. No references to internal configurations.",
      local_why_label:"Why do it",
      how_steps_aria:"Stages of the system",
      how_s5_desc:"Every answer includes references to the original sources for checking and further reading.",
      how_s5_title:"Verification",
      how_s4_desc:"The system generates a concise, contextual answer based on the content found.",
      how_s4_title:"Answer",
      how_s3_desc:"The user’s request is matched against the indexed content to find the most relevant passages.",
      how_s3_title:"Retrieval",
      how_s2_desc:"Content is processed and indexed for effective search.",
      how_s2_title:"Processing",
      how_s1_desc:"Authorised content from different areas.",
      how_s1_title:"Sources",
      how_flow_aria:"How-it-works diagram",
      how_c4:"Answer with references to the sources",
      how_c3:"Search across indexed content",
      how_c2:"Processing and indexing",
      how_c1:"Authorised company content",
      how_note:"The diagram shows how it works in general terms, without internal details or confidential information.",
      rag_fig_aria:"Figure: a reading head picks one of four sources.",
      rag_fig_svg:"Four records in a crate and a single reading head that slides along a rail above them. Where it stops, the record under the head slides out of its sleeve.",
      rag_fig_hint:"Choose a source: these are the four kinds of content the assistant consults.",
      rag_fig_start:"A single access point for the company sources.",
      rag_fig_reading:"The head is reading {name}.",
      rag_fig_src1:"Tickets",
      rag_fig_src2:"Inventory",
      rag_fig_src3:"Documents",
      rag_fig_src4:"Procedures",
      how_lead:"The system reads the authorised company content and answers questions by citing its sources.",
      case_how_label:"How it works",
      c1_feedback:"Today the tool is used by an entire Operating Unit, whose feedback is positive, and by its Manager. People who did not use it saw it in their colleagues’ hands and tried it.",
      case_issues_label:"After the launch",
      c1_impact4_v:"according to user feedback they are correct and also link the history of past issues.",
      c1_impact5_k:"Enterprise AI project, after the RAG:",
      c1_impact5_v:"thanks to the RAG I was selected as one of 6 InfoCamere employees in the enterprise AI solutions project, run by 1 director and 1 deputy director.",
      c1_impact4_k:"Answers:",
      c1_impact3_v:"14 users, the Manager and 13 of their collaborators, up to 15 questions a day.",
      c1_impact3_k:"Usage:",
      c1_impact2_v:"from half a day or a full day to 2 hours.",
      c1_impact2_k:"Analysis after an issue",
      c1_impact_how_k:"How I measured it:",
      c1_impact_how_v:"with internal quantitative user feedback, collected over a year on the cases handled in that period.",
      c1_impact_cost_k:"Cost avoided:",
      c1_impact_cost_v:"I did not build a custom model: I reused, in a different way, the tools and resources the company already had.",
      c1_impact_priv_k:"Data not published:",
      c1_impact_priv_v:"some data cannot be published, so here you only find what I can state.",
      c1_impact1_v:"from an hour to 15 minutes.",
      c1_impact1_k:"Handling an issue",
      case_impact_label:"Results",
      tech_p1:"The sources are all updated together. The tool can be used by every user who has company access.",
      tech_p2:"I split documents into chunks by paragraph, length and section. Search works on keywords today; I am implementing vector search, by meaning, which is not in use yet.",
      tech_p3:"The answer is generated by a cloud model, guided by instructions written for this use. I review user feedback and analyse the logs every day. When the tool finds no answer, I fix the path to the sources and the instructions.",
      outside_label:"Outside work",
      sec_outside:"Hobbies",
      outside_link:"See the hobbies",
      outside_lead:"Music and Hi-Fi, photography, watches, books and animals.",
      page_title_outside:"Hobbies | Nicolò Forcolin",
      page_description_outside:"Music and Hi-Fi, photography, watches, books and animals: Nicolò Forcolin’s hobbies outside work.",
      out_music_label:"Music and Hi‑Fi",
      out_music_desc:"I play guitar and, in my spare time, drums.",
      out_artists_desc:"Among my favourite artists are Miles Davis, Marcus Miller, YES, Bach, Black Sabbath, Jean‑Luc Ponty, Igorrr and Jack White.",
      out_music_link:"See the Spotify profile",
      out_audio_desc:"I am an audiophile. I listen on Sony and HiFiMan headphones, and at home on a Sony system.",
      out_photo_label:"Photography",
      out_photo_desc:"I am growing my Instagram profile with photos I take myself, edited with Lightroom Mobile presets. I would like to own a Leica Q3.",
      out_photo_link:"See the Instagram profile",
      out_books_label:"Reading",
      out_books_desc:"I mostly read biographies and autobiographies.",
      out_watch_label:"Watches",
      out_watch_desc:"I am a watch enthusiast. My all-time favourite is the Omega Speedmaster, both the standard version and the First Omega In Space.",
      out_pets_label:"Animals",
      out_pets_desc:"I love cats and reptiles.",
      page_description_experience:"Nicolò Forcolin’s path: from insurance policies to a RAG in production, by way of the Service Desk.",
      page_title_experience:"Experience | Nicolò Forcolin",
      experience_lead:"From insurance policies to a RAG in production, by way of the Service Desk.",
      page_title_notfound:"Page not found | Nicolò Forcolin",
      page_description_notfound:"The page you were looking for does not exist or has moved.",
      nf_title:"This page went on holiday",
      nf_lead:"It didn’t tell anyone, but the best of the site is still here.",
      nf_home:"Back to the home page",
      nf_error:"If you think this is a mistake, write to me:",
      sec_percorso:"Experience",
      xp5_link:"See the initiatives",
      xp5_lead:"36 colleagues from other units supported in using AI, in groups and one to one, at their request.",
      xp5_desc:"I am an InfoCamere Social Ambassador.",
      xp5_title:"AI advisory and adoption",
      xp5_period:"2025 – present",
      xp4_link:"Read the RAG project",
      xp4_lead:"I put two RAG systems into production, then unified them. Today an entire Operating Unit and its Manager use it.",
      xp4_desc:"With my manager I defined the operational needs and chose the tool. I look after sources, web app, testing and adoption, together with other units and middle management. It cuts the time needed to handle an incident and to analyse it afterwards.",
      xp4_desc2:"In parallel I ran an experiment with local AI models. Thanks to the RAG I was selected for a later enterprise AI solutions project, run by 1 director and 1 deputy director: I am one of the 6 InfoCamere employees involved.",
      xp4_title:"Enterprise RAG contact, InfoCamere",
      xp4_period:"2026 – present",
      xp3_desc:"I collaborate on managing the IT infrastructure of the Italian Chambers of Commerce system, with a close eye on service reliability.",
      xp3_title:"Service Desk, InfoCamere",
      xp3_period:"2022 – present",
      xp2_desc:"My first hands-on IT role: infrastructure support and troubleshooting.",
      xp2_grant:"Google scholarship for WorkInTech, first Italian edition.",
      xp2_title:"IT specialist intern, IdeaGrip",
      xp2_period:"Feb – Sep 2022",
      xp1_desc:"Real clients, in a heavily regulated sector.",
      xp1_title:"Insurance advisor, Assicurazioni Generali",
      xp1_period:"Oct 2020 – Feb 2022",
      adv_internal_desc:"At their request I supported 36 colleagues, in group and one-to-one sessions: I showed how to use their own work tools and AI to make production tools more effective.",
      adv_internal_title:"Internal AI advisory for colleagues",
      advisory_internal_label:"Internal advisory",
      c1_role3_v:"rollout to the members of the Unit, testing, issue handling, collecting feedback during testing and after launch, adoption.",
      c1_role3_k:"With users:",
      c1_role2_v:"sourcing and cleaning the data and sources, building and launching the two RAG systems, then unifying them, the web app, the answer logic and the attached user manual.",
      c1_role2_k:"Hands-on:",
      c1_role1_v:"defining the operational needs and sharing the tool.",
      c1_role0_k:"My decisions:",
      c1_role0_v:"choosing the starting AI model and designing the tool for maximum usability.",
      c1_role1_k:"With my manager:",
      c1_role4_k:"With other units and middle management:",
      c1_role4_v:"project coordination.",
      case_role_label:"My role",
      enablement_label:"Training and adoption",
      enablement_title:"Sharing practical experience",
      enablement_desc:"I have spoken at internal AI sessions. Since 2025, I have also been an InfoCamere Social Ambassador, promoting digital culture and sharing experience from my work.",
      hero_intro:[
        [{t:"I know people, I talk about things, I get them done."}],
        [{t:"IT specialist for public administrations and companies, I talk about AI and bring it into business processes."}],
        [{t:"Let’s grab a coffee",href:"contatti.html",cta:true}]
      ],
      stats_label:"In numbers",
      stat1_v:"36",
      stat1_k:"professionals supported and trained",
      stat2_v:"80%",
      stat2_k:"correct answers on the local AI model",
      stat4_v:"75%",
      stat4_k:"less time to handle and analyse the problem, thanks to the RAG",
      home_clients_pre:"I have worked with",
      hero_more:"Keep scrolling down the page",
      faq_title:"FAQ",
      faq1_q:"Do you only work with the public sector?",
      faq1_a:"No. My work started in the public sector, but SMEs and professionals face the same problems.",
      how_title:"How I work",
      how1_t:"Coffee or video call",
      how1_d:"You tell me what your team does and which tasks come back every day. No preparation needed.",
      how2_t:"An honest look",
      how2_d:"I listen. I look at documents, tools and steps. I tell you where AI can help and where it is not needed.",
      how3_t:"A small first tool",
      how3_d:"We start from a single case, tested on real work. If it works, we extend it.",
      faq2_q:"Does the data stay in-house?",
      faq2_a:"It depends on the architecture. With models that run on the organisation’s own infrastructure, documents do not leave: I have tested them, with 80 correct answers out of 100 test questions. With an external service, data passes through a provider, and it has to be assessed case by case.",
      faq3_q:"Where do we start?",
      faq3_a:"With a problem that costs you time every week. The enterprise RAG started that way: an issue now takes 15 minutes instead of an hour, and the analysis after an issue takes 2 hours instead of half a day or a full day.",
      skip_to_content:"Skip to content",
      page_title:"Nicolò Forcolin | AI in business processes, for public administrations and companies",
      page_description:"IT specialist for public administrations and companies, bringing AI into business processes. An AI assistant I built cuts post-incident analysis from half a day or a full day to 2 hours.",
      rag_step1_kicker:"Initial sources",
      rag_step1_title:"Documentation and incident history",
      rag_step1_desc:"Two separate knowledge collections.",
      rag_step2_kicker:"First implementation",
      rag_step2_title:"Two RAG systems",
      rag_step2_desc:"Dedicated retrieval for operational and documentation needs.",
      rag_step3_kicker:"Evolution",
      rag_step3_title:"Unified system and new sources",
      rag_step3_desc:"A broader project for reconstructing context.",
      local_step1_title:"Controlled datasets",
      local_step1_desc:"Data prepared with a top manager for testing.",
      local_step2_title:"Llama and Gemma",
      local_step2_desc:"Fine-tuning with Unsloth on Google Colab, with company PCs, accounts and data.",
      local_step3_title:"Ollama and local demos",
      local_step3_desc:"Local inference and demonstrations.",
      back_to_site:"Back to home",
      colophon_title:"Contact",
      cta_title:"To talk about a project",
      cta_button:"Write to me",
      gl_title:"Technical terms",
      gl_rag_t:"RAG",
      gl_rag_d:"“Retrieval-Augmented Generation”. The assistant first looks in the company’s documents for the relevant passages, then writes the answer based on them and names the sources.",
      gl_idx_t:"Indexing",
      gl_idx_d:"Preparing the documents so they can be found quickly, like the index of a book.",
      gl_vec_t:"Vector search",
      gl_vec_d:"Search by meaning rather than exact words: it also finds texts that say the same thing in other words.",
      gl_llm_t:"AI model",
      gl_llm_d:"A program trained on large amounts of text, able to write answers in natural language.",
      gl_web_t:"Web app",
      gl_web_d:"An application used from the browser, with nothing to install.",
      gl_open_t:"Open model",
      gl_open_d:"An AI model whose files can be downloaded and run on your own computer, without going through an outside service.",
      gl_ft_t:"Fine-tuning",
      gl_ft_d:"Further training of a ready-made model on specific examples, to specialise it on a topic.",
      gl_inf_t:"Inference",
      gl_inf_d:"Using the model to produce an answer, which is different from training it.",
      gl_par_t:"Billions of parameters",
      gl_par_d:"Measures the size of a model: more parameters usually mean more capability, but also more memory and time to answer.",
      gl_hal_t:"Invented information",
      gl_hal_d:"Answers that sound plausible but do not match the facts or the sources. Also called “hallucinations”.",
      gl_loc_t:"Local",
      gl_loc_d:"The model runs on computers controlled by the organisation, without sending data to outside services.",
      gl_tools_t:"Hugging Face, Ollama, Unsloth, Google Colab",
      gl_tools_d:"Tools: Hugging Face is the site where open models are downloaded, Ollama is the program that runs them on your own computer, Unsloth makes fine-tuning faster, Google Colab is the service that lends computing power in the cloud.",
      gl_quant_t:"Quantization",
      gl_quant_d:"Reducing the precision of the numbers a model is stored in, so it takes less memory and runs on ordinary computers, usually with a slight loss of quality.",
      new_tab_hint:" (opens in a new tab)",
      copy_email:"Copy email address",
      contact_more:"For any other request or information:",
      contact_phone_show:"Phone number",
      copy_phone:"Copy phone number",
      copy_done:"Copied to clipboard",
      footer_place:"© {year} Nicolò Forcolin, Padua, Italy.",
      colophon_note:"Personal website. The activities described here are presented in a personal capacity.",
      footer_privacy_link:"Privacy notice",
      privacy_title:"Privacy notice",
      privacy_intro:"This site uses aggregated visit analytics without tracking cookies. It collects personal data only if you write to me through the contact form.",
      privacy_s1_h:"Data controller",
      privacy_s1_pre:"Nicolò Forcolin, Padua, Italy. For any request about this notice, message me on ",
      privacy_s1_post:".",
      privacy_s2_h:"Aggregated analytics",
      privacy_s2_p:"The site counts page views and estimates unique visitors each day with a pseudonymous identifier that changes daily and is derived from IP address and user agent, which I do not store. It records, in aggregate, the site you came from (for example LinkedIn), without the full address. It uses no tracking cookies and does not follow visitors from one day to the next, so a Do Not Track or Global Privacy Control signal changes nothing. Administrator login uses essential authentication cookies. Aggregates are stored on Upstash Redis.",
      privacy_s3_h:"Server technical logs",
      privacy_s3_pre:"The site is hosted on ",
      privacy_s3_post:", which for security and network operation automatically records standard technical logs for every request (e.g. IP address, user agent, page, date and time). Vercel manages them under its own privacy policy and this site does not use them for profiling.",
      privacy_s3b_h:"Legal basis and retention",
      privacy_s3b_p:"I process this data for my legitimate interest in knowing how many people visit the site and keeping it secure (Art. 6(1)(f) GDPR). Aggregate statistics are deleted automatically after 90 days; technical logs are kept by Vercel under its own policy. Vercel and Upstash may process data outside the European Economic Area: their safeguards are described in their privacy policies.",
      privacy_s4_h:"Data shown on the site",
      privacy_s4_p:"The contact details (email, Instagram, LinkedIn) on the home page are the author’s own personal data, shown voluntarily so people can get in touch: the site does not collect or process them. The photos in the Instagram section are copies hosted here, so opening the page does not contact Instagram. A link to Instagram takes you to their service, which has its own privacy policy.",
      privacy_s5_h:"Your rights",
      privacy_s5_p:"You can ask me for access, deletion, correction or to object by email or by messaging me on LinkedIn. These rights apply in full to messages sent through the form; for the analytics, to the extent they cover pseudonymous data I cannot link back to a person. You can also complain to the Italian data protection authority, the Garante (garanteprivacy.it).",
      privacy_s6_h:"Changes to this notice",
      privacy_s6_p:"This notice is updated if the site’s tools change. The version in force is always the one published on this page.",
      privacy_updated:"Last updated: November 2026.",
      page_title_contact:"Contact | Nicolò Forcolin",
      page_description_contact:"Tell me what your team does and where it loses time: a form to write to Nicolò Forcolin and set up a call or a coffee.",
      page_title_checklist:"AI on company documents checklist | Nicolò Forcolin",
      page_description_checklist:"A free three-page checklist to tell whether your company’s or administration’s documents are ready for an AI assistant: data, confidentiality, testing, validation and return.",
      contact_title:"Let’s grab a coffee",
      contact_lead:"Tell me what your team does and where it loses time every day. I read every message myself and reply to set up a call or a coffee. If AI isn’t the answer, I’ll tell you.",
      contact_name:"Full name",
      contact_email:"Email",
      contact_org:"Company or organisation",
      contact_kind:"Type of organisation",
      contact_kind_none:"Choose",
      contact_kind_pa:"Public administration",
      contact_kind_pmi:"Small or medium business",
      contact_kind_pro:"Independent professional",
      contact_kind_other:"Other",
      contact_phone:"Phone, if you prefer a call",
      contact_message:"What your team does and where it loses time",
      contact_message_hint:"A few lines are enough: what you do, which task takes up the most time, which tools you use today.",
      contact_err_name:"Please enter your name.",
      contact_err_email:"Please enter a valid email address.",
      contact_err_phone:"Please check the phone number.",
      contact_err_message:"Please write at least a few lines.",
      contact_privacy_pre:"I use this data only to reply to you and delete it after 12 months.",
      contact_send:"Send the request",
      contact_status_sending:"Sending…",
      contact_status_ok:"Message received. I’ll reply to the address you gave.",
      contact_status_invalid:"Please check the marked fields.",
      contact_status_rate:"Several messages have already come from this network today. Try again tomorrow or email me.",
      contact_status_error:"The message didn’t go through. Try again shortly or email me.",
      privacy_form_h:"Contact form",
      privacy_form_p:"If you write to me from the Contact page, I store your name, email, company or organisation, type of organisation, phone number (if you give one), your message, and the date and page language. I use them only to reply, at your request (Art. 6(1)(b) GDPR). They are stored on Upstash Redis, only I read them and I don’t pass them on. They are deleted after 12 months, or earlier if you ask. To limit spam I count the messages sent in a day using a pseudonymous identifier derived from the IP address, deleted after 24 hours. Each message also reaches me in full on my personal Telegram account; Telegram may process the data outside the European Economic Area under its own policy, and I delete the forwarded message within the same 12 months.",
      hero_cta2:"Projects and Initiatives",
      hero_checklist:"Download the free checklist",
      home_cl_t:"AI on company documents checklist",
      cl_title:"The 5-step checklist for bringing AI to company documents",
      cl_lead:"So you don’t waste budget and keep your data safe. These are the steps I use in my projects, collected in three pages.",
      cl1_t:"Is your data ready?",
      cl1_d:"An AI assistant is only as reliable as the documents it reads.",
      cl2_t:"Where does the data go?",
      cl2_d:"Cloud or local model: you choose by how confidential the documents are.",
      cl3_t:"The 20-question test",
      cl3_d:"How to try the tool with real questions before handing it to colleagues.",
      cl4_t:"Who validates the answers?",
      cl4_d:"AI proposes, the professional checks.",
      cl5_t:"Working out the return",
      cl5_d:"How to measure whether you are really saving time.",
      lead_consent:"I agree that Nicolò Forcolin uses my email to give me access to the checklist and to know who downloaded it.",
      lead_err_consent:"Consent is needed to download the checklist.",
      lead_note:"No newsletter. The PDF downloads after you submit, it is not sent by email.",
      lead_send:"Download the checklist",
      lead_status_sending:"One moment…",
      lead_status_ok:"Thank you. The checklist is downloading.",
      privacy_lead_p:"If you ask for the checklist, I save your email address, the date and the page language, with the consent you give by ticking the box (art. 6(1)(a) GDPR). I use them to give you access to the checklist and to know who downloaded it. After you submit, the PDF downloads in your browser: I do not verify the address and I do not write to you to send it. They are in the same store as the form messages, deleted after 12 months, or earlier if you ask. The request also reaches me on Telegram, on my personal account; Telegram may process data outside the European Economic Area, under its own policy, and I delete the notification within the same 12 months. I do not subscribe you to any newsletter.",
      page_title_test:"How ready is your organisation for AI | Nicolò Forcolin",
      page_description_test:"Eight statements, about two minutes: an indication of how your organisation handles AI tools, data, rules, training and checks.",
      ts_title:"How ready is your organisation for AI?",
      ts_lead:"Eight statements, about two minutes. Answer for the situation as it is, not as you would like it to be.",
      ts_no:"No",
      ts_partly:"Partly",
      ts1_q:"We know which AI tools people use at work, including unapproved ones.",
      ts1_2:"Fairly well",
      ts1_3:"Yes, with an up-to-date list",
      ts2_q:"There is a written rule on which data may be entered into AI tools.",
      ts2_1:"It exists but not everyone knows it",
      ts2_2:"Yes, and most people know it",
      ts2_3:"Yes, and it is applied and checked",
      ts3_q:"We know where data is processed when we use an AI model.",
      ts3_2:"In most cases",
      ts3_3:"Yes, for every use case",
      ts4_q:"We have assessed risks and obligations (GDPR, AI Act) for at least one use case.",
      ts4_1:"We are thinking about it",
      ts4_2:"For one case, informally",
      ts4_3:"Yes, with a documented assessment",
      ts5_q:"People are trained on the limits of AI, such as plausible but false answers.",
      ts5_1:"Only a few",
      ts5_2:"Yes, part of the team",
      ts5_3:"Yes, with regular training",
      ts6_q:"We have at least one case where the time saved has been measured.",
      ts6_1:"We have an estimate",
      ts6_2:"Yes, measured on one process",
      ts6_3:"Yes, measured and compared with before",
      ts7_q:"It is clear who is accountable for decisions made with the help of AI.",
      ts7_2:"Yes, in most cases",
      ts7_3:"Yes, with written roles",
      ts8_q:"We check AI output before using it with clients or in official documents.",
      ts8_1:"Sometimes",
      ts8_2:"Almost always",
      ts8_3:"Yes, with a review checklist",
      ts_err:"Answer all eight statements.",
      ts_send:"See the result",
      ts_b1_t:"Early stage",
      ts_b1_d:"Start with an inventory: which tools people use and with what data. Without it, rules have nothing to apply to.",
      ts_b2_t:"Taking shape",
      ts_b2_d:"Some pieces are already in place. The next step is to set clear rules on data and accountability and test them on a real case.",
      ts_b3_t:"Advanced",
      ts_b3_d:"The foundations are there. Strengthen monitoring and ongoing training, and measure results over time.",
      ts_note:"This test gives a general indication and does not replace a legal or technical assessment.",
      ts_note_link:"If you want to talk it through, write to me",
      page_title_method:"How I work | Nicolò Forcolin",
      page_description_method:"AI advisory, AI systems, training and governance: what you get, how we start and what I do not do.",
      cw_title:"How I work",
      cw_lead:"Four areas of work, for public administrations, companies and professionals. We always start from a concrete problem and a single case.",
      cw_get:"What you get.",
      cw1_get:"A list of where AI can save time and where it is not needed, before spending on technology.",
      cw2_get:"An assistant that answers from the company’s documents and cites its sources, tested with real questions before colleagues get it.",
      cw3_get:"Group and one-to-one sessions on the tools you already use, until people use them on their own.",
      cw4_get:"Guidance on which data may leave, which tools to adopt and what to keep on your own infrastructure, with tests on local models when needed.",
      cw_steps_t:"How we start",
      cw_not_t:"What I do not do",
      cw_not1:"Legal or compliance opinions. On GDPR and the AI Act I point out what to check; the assessment is for a lawyer.",
      cw_not2:"Selling tools or licences. I take no commission from vendors and recommend what the case needs.",
      cw_not3:"Certifications or compliance attestations.",
      cw_cta:"Let’s grab a coffee",
      page_title_aiuse:"How I use AI on this site | Nicolò Forcolin",
      page_description_aiuse:"Where AI comes into the site: code, text revision and translations. No visitor data is sent to AI services.",
      au_title:"How I use AI on this site",
      au_lead:"I work with AI every day, on this site too. Here is where it comes in and where it does not.",
      au1_t:"Code",
      au1_p:"Pages, styles and scripts are written with Claude Code, an AI coding assistant, at my request. Before every release the code goes through automated tests.",
      au2_t:"Texts",
      au2_p:"I write the Italian texts myself. I use AI for corrections and rewording, which I review before publishing.",
      au3_t:"Translations",
      au3_p:"The English and Chinese versions are translated with AI from the Italian text.",
      au4_t:"Visitor data",
      au4_p:"No visitor data is sent to AI services. Statistics are aggregated and use no tracking cookies. The AI readiness test is calculated in your browser and does not send your answers.",
      au4_more:"What I collect through the form and the checklist is described in the privacy notice.",
      footer_ai_link:"How I use AI",
      home_test_link:"Take the AI readiness test",
      home_how_link:"What you get and what I do not do",
      stats_src:"How they are measured. 36 colleagues supported at their request, in groups and one to one. 80 correct answers out of 100 test questions, with models run locally. 75% from the times reported by operators in feedback collected over a year: from 60 to 15 minutes to handle an issue.",
      sec_localai_title:"Local AI",
      for_whom_label:"For whom",
      for_whom_text:"Companies, SMEs, professionals and public administrations that want to keep their data under control: I tested local AI models on specific questions and dedicated datasets, and I describe the results and limits.",
      for_whom_text2:"Those leading digital transformation: at InfoCamere I started from operational needs, launched an AI assistant that answers from company documents and improve it with user feedback. I have also supported colleagues from other units.",
      for_whom_text3:"People working on international projects: AI consulting for the CEO and an application to a tech contest in China.",
      for_whom_link:"Local AI",
      for_whom_profile:"Google Developer",
      sec_lavori:"Projects",
      sec_apps:"Apps",
      apps_label:"Personal use",
      app5_link:"See METER",
      app5_title:"METER",
      app5_meta:"Private web app",
      home_app5_d:"My Spotify listening told as a recap of the last two months.",
      app5_desc:"It keeps a memory of what I listen to. From Spotify data and my own ratings it builds a recap of the last two months, told by Jessica, with Petra the cat moving to the music. The maths is written in code, with no artificial intelligence.",
      app5_cap1:"The recap",
      app5_alt:"Screen of METER: Jessica’s recap with plays, tracks and artists, the player and Petra the cat.",
      app5_cap2:"Most played artists",
      app5_alt2:"Screen of METER: the most played artists of the last four weeks.",
      app5_cap3:"Most played tracks",
      app5_alt3:"Screen of METER: the ranking of the most played tracks.",
      app6_link:"See NotPoor",
      app6_title:"NotPoor",
      app6_meta:"Android app",
      home_app6_d:"Expenses, income, savings and mileage, with data only on the phone.",
      app6_desc:"It keeps track of expenses, income, savings and the car’s mileage. Everything stays on the phone.",
      app6_cap1:"This month’s expenses",
      app6_alt:"Screen of NotPoor: this month’s expenses and what is left.",
      app6_cap2:"The summary",
      app6_alt2:"Screen of NotPoor: the expense summary with charts.",
      app6_cap3:"Savings",
      app6_alt3:"Screen of NotPoor: savings and the goal.",
      apps_lead:"The apps I built for personal use. The screens are examples, with invented data.",
      area_app_d:"The apps I built for personal use.",
      app1_link:"See the shifts app",
      app2_link:"See Atelier",
      app3_link:"See the dashboard",
      app4_link:"See Agents",
      page_title_apps:"Apps | Nicolò Forcolin",
      page_description_apps:"Apps built by Nicolò Forcolin: shifts, wardrobe, a home dashboard and AI agents. Example screens.",
      app1_title:"Shifts app",
      app1_meta:"Android app",
      app1_desc:"Shows today’s shifts and the following days, with a home screen widget and Google Calendar sync. Behind it is a Google Apps Script that reads a spreadsheet and updates the calendar.",
      app2_title:"Atelier",
      app2_meta:"Personal web app",
      app2_desc:"A digital wardrobe: it recognises garments from photos with the OpenAI API, suggests an outfit for the day from season, appointments and washed items, and saves data to Google Drive.",
      app3_title:"Building dashboard",
      app3_meta:"Private web app",
      app3_desc:"A dashboard to follow payments, meetings and communications of the building. It reads Gmail and Google Calendar read-only, keeps only essential data and encrypts it before saving.",
      app1_alt:"Screen of the shifts app: today’s shift highlighted and the list of the following days.",
      app2_alt:"Screen of Atelier: the welcome screen, with the button to open the wardrobe.",
      app3_alt:"Screen of the dashboard: next deadline, summary and latest communications.",
      app1_cap1:"Today’s shift and the week",
      app1_cap2:"The month",
      app1_alt2:"Screen of the shifts app: the month calendar with each day’s shift.",
      app1_cap3:"The team",
      app1_alt3:"Screen of the shifts app: who is on shift in the team.",
      app2_cap1:"The welcome screen",
      app2_cap2:"The wardrobe by category",
      app2_alt2:"Screen of Atelier: the wardrobe with category filters and garment cards.",
      app2_cap3:"The calendar",
      app2_alt3:"Screen of Atelier: the week calendar with the garments picked for today.",
      app3_cap1:"The home with the next deadline",
      app3_cap2:"Payments",
      app3_alt2:"Screen of the dashboard: payment deadlines, upcoming and past due date.",
      app3_cap3:"Meetings",
      app3_alt3:"Screen of the dashboard: the next meeting, the scheduled ones and the history.",
      app4_title:"Agents",
      app4_meta:"Android app",
      app4_desc:"It collects the AI agents I use, one per task, each in a text file. From the app you create one on the spot, or take one already in use for something else and edit it on the fly. Each agent can have its own memory, attached documents, including from Google Drive, and the calendar agenda, and several agents can be chained: the output of one passes to the next. A widget on the home screen lists them and, with one tap, sends the chosen agent to the AI app you prefer. Contexts group the agents and can be duplicated to reuse them elsewhere.",
      app4_alt:"Screen of Agents: the list of agents in the Personale context, with the button to add one.",
      app4_cap1:"The agents of the active context",
      app4_alt2:"Screen of Agents: the instructions of the Codice agent, the request field and the button to send it to an AI app.",
      app4_cap2:"An agent ready to send",
      app4_alt3:"Agents widget on the home screen: the list of agents of the active context.",
      app4_cap3:"The widget on the home screen",
      home_app1_d:"An Android app that shows today’s shifts and the following days, with a home screen widget. It syncs with Google Calendar.",
      home_app2_d:"A digital wardrobe that recognises garments from photos and suggests the outfit of the day from season, appointments and washed items.",
      home_app3_d:"A dashboard that gathers the building’s payments, meetings and communications. It reads Gmail and Google Calendar read-only.",
      home_app4_d:"My AI agents, sent with one tap to the AI app I prefer.",
      sec_other:"Other initiatives",
      c1_status_ic:"InfoCamere, in production since 2026",
      c2_status_ic:"InfoCamere, experiment completed in 2026",
      club_desc:"A professional community dedicated to respectful relationships and kind leadership.",
      c1_summary:"I unified two working RAG systems into a single access point, with more company sources connected. Users write the question the way they would ask a colleague: the answer puts what is needed right now first, then possible causes, procedures, similar cases and links to the sources.",
      c2_summary:"On 100 test questions, 80 answers were correct and answers improved on the starting models, an excellent result for a test. In production you would want a deterministic result, 100 out of 100. These are observations on a small sample, not a measure of accuracy that holds in general. It was a test, and for now it was decided not to take it further.",
      c2_unpub:"Some of the test data cannot be published and does not appear here.",
      case_results_label:"Results and limitations",
      case_problem_label:"Goal",
      case_solution_label:"What I did",
      case_learning_label:"Learning",
      case1_title:"Enterprise RAG",
      c1_status:"In production since 2026",
      case_fact_status:"Status",
      case_fact_users:"Used by",
      case_fact_users_v:"14 users: the Manager and 13 of their collaborators",
      c1_problem:"Cut the time needed to rebuild the context of an issue, starting from information scattered across different tools and keeping costs down.",
      c1_impact:"An AI assistant (RAG) that answers teams’ questions from the company’s own documents, with the sources in view. It handles operational issues and middle-management analyses faster.",
      c1_learning:"After the launch, some users kept searching by hand. Slowdowns and gaps in the data came up: a tool that works is not enough. I worked on the user manual and on talking directly with users. Before extending an assistant like this you need reliable sources and clear instructions on how to use it.",
      case2_title:"Local AI Experiment",
      case2_short:"Local AI",
      c2_status:"Experiment completed in 2026",
      site_title:"This website",
      site_status:"Online",
      site_desc:"The site is built with Claude Code, Anthropic’s AI coding assistant. Structure, copy and visual choices are mine and I review the result of every change; the AI writes the code and the tests.",
      c2_problem:"An informal internal test to evaluate specialised models on InfoCamere-related questions. The goals: more control over data, potentially lower costs and less dependence on external vendors.",
      c2_solution:"I chose Llama 3.1 8B, Gemma 2B, Gemma 4 E2B and Gemma 4 31B on Hugging Face, in different sizes (from 2 to 31 billion parameters). With specific datasets prepared together with a top manager I trained them further (fine-tuning with Unsloth and LoRA) on Google Colab, using company PCs, accounts and data, then ran them locally with Ollama.",
      c2_learning:"The further training improved answers on the topics tried. 80 out of 100 is an excellent result for a test, but in production you would want a deterministic result, 100 out of 100. To put it into use you would need repeatable tests, acceptance criteria set beforehand and a check of the answers against the sources.",
      dabo_title:"DABO, advisory and international bid",
      dabo_desc:"Consulting for the CEO of DABO, then in the team for the application to the “Sprint Forward in Golden Boots Innovation & Entrepreneurship Competition” at the Saichuang Weilai (SCWL) Southeast Asia InnoTech Center, in China. The journey ended at the international stage in Singapore, on 12 September 2026.",
      c2_lead:"A test of open AI models trained on specific questions and run locally, without sending data outside.",
      advisory_label:"External advisory",
      community_label:"Community",
      club_title:"Club degli Uomini Gentili",
      case_flow_label:"How it evolved",
      page_title_rag:"Enterprise RAG | Nicolò Forcolin",
      page_description_rag:"An AI assistant that answers from company documents and cites its sources, to handle operational issues and middle-management analyses faster. In production since 2026.",
      page_title_local:"Local AI Experiment | Nicolò Forcolin",
      page_description_local:"A test of open AI models (Llama, Gemma) trained on specific questions and run locally with Ollama, without sending data outside.",
      home_ig_note:"Copies hosted on this site, with views as of November 2026.",
      ig_views:"views",
      ig_alt1:"A street in Brussels seen from above, with a church in the background and a cloudy sky.",
      ig_alt2:"Portrait of Nicolò Forcolin on an orange background, wearing a leather jacket and a black turtleneck.",
      ig_alt3:"A terrace in the evening with white tables, lit lanterns and blue cushions.",
      page_title_projects:"Projects and Initiatives | Nicolò Forcolin",
      page_description_projects:"Nicolò Forcolin’s AI projects and consulting, training and community initiatives.",
      note_title:"Notes",
      note_lead:"What I think about AI in organizations, starting from what I see working and what I see not working.",
      note_all:"All notes",
      recog_title:"Talks and recognition",
      events_title:"Events",
      rec1_t:"Invited guest",
      rec1_d:"I am taking part as a guest in the open lesson “AI and Beyond” on AI, storytelling and negotiation, in Rovigo on 22 December 2026, curated by Filippo Martini, Faculty Member at Bologna Business School and adjunct professor at the University of Ferrara.",
      rec2_t:"Speaker",
      rec2_d:"Internal sessions on AI at InfoCamere, sharing hands-on experience.",
      rec3_t:"Social Ambassador",
      rec3_d:"InfoCamere, since 2025: I promote digital culture and share the experience I have gained at work.",
      rec4_t:"Enterprise AI project",
      rec4_d:"Selected thanks to the RAG as one of 6 InfoCamere employees in the enterprise AI solutions project.",
      rec5_t:"Advisory to the CEO",
      rec5_d:"DABO: advice to the CEO, then part of the team for the application to a Chinese tech contest, the “Sprint Forward in Golden Boots Innovation & Entrepreneurship Competition”.",
      recog_photo_alt:"Nicolò Forcolin in the office",
      recog_photo_t:"In the office",
      recog_photo_cap:"Before presenting it to the company’s external clients.",
      recog_photo2_alt:"Nicolò Forcolin with colleagues holding a large red cloth in front of the IC Talks screen",
      recog_photo2_cap:"As Social Ambassador, at the day against violence against women, 25 November 2026.",
      recog_photo3_alt:"Nicolò Forcolin with Maria Elena Boschi at the event in Florence",
      recog_photo3_t:"Italia Viva event in Florence",
      recog_photo3_cap:"2–4 October 2026, with Maria Elena Boschi. I was part of the “Meritare l’Europa” group: three days of meetings and discussion on Europe, institutions, the economy, work, technology and society.",
      nt_sources:"Sources",
      nt_date:"29 November 2026",
      nt_min:"2 minutes to read",
      home_notes_title:"Notes",
      page_title_note:"Notes | Nicolò Forcolin",
      page_description_note:"What I think about AI in organizations, starting from what I see working and what I see not working.",
      nt1_t:"Data first, then RAG",
      nt1_d:"A RAG helps where documents are in chaos, but it only works if the data is valid. Cleaning comes first.",
      nt1_lead:"A RAG is most useful where documents are in chaos. But it only works if the data is valid, so cleaning data and sources comes before everything else.",
      nt1_h1:"Where it makes the difference",
      nt1_p1:"Information scattered across different tools, documents in several versions, problems that take time just to rebuild the context. With the enterprise RAG I launched at InfoCamere, handling an issue takes 15 minutes instead of an hour, and the analysis after an issue takes 2 hours instead of a day.",
      nt1_h2:"What the real work was",
      nt1_p2:"I merged two RAG systems that were already working into a single point of access. The longest part was finding and cleaning data and sources, before building the answers. A RAG does not know which document is the right one: if the sources contradict each other, the assistant cites both with the same confidence.",
      nt1_h3:"What happened after launch",
      nt1_p3:"Some users kept searching by hand. Slowdowns and gaps in the data emerged: a tool that works is not enough. I worked on the user manual and on talking directly with the users. Those who used it were so satisfied that even people who did not use it saw it in their colleagues’ hands and tried it.",
      nt1_h4:"Before extending it",
      nt1_p4:"You need reliable sources and clear instructions on how to use it. When the sources are in order, a good search is sometimes already enough and the RAG is not needed.",
      page_title_notedati:"Data first, then RAG | Nicolò Forcolin",
      page_description_notedati:"A RAG helps where documents are in chaos, but it only works if the data is valid. Cleaning comes first.",
      nt2_t:"Local AI and cloud in government",
      nt2_d:"Public administrations use hybrid systems. What stays in-house, what goes to the cloud, and what I have seen up close.",
      nt2_lead:"In public administration, hybrid systems that combine cloud and local are in use. Choosing only one or only the other is rare.",
      nt2_h1:"How it is split",
      nt2_p1:"Sensitive data and everyday tasks run on local models or on regional servers managed in-house, as in the federated territorial cloud model. Qualified cloud is used for the heaviest workloads.",
      nt2_h2:"What I see up close",
      nt2_p2:"From my experience and from what InfoCamere states publicly, cloud computing services are delivered mainly through its own technology infrastructure, with its operating base in Padua. Local AI, for now, exists only as a test.",
      nt2_h3:"A test that was already hybrid",
      nt2_p3:"I tried open models (Llama and Gemma) trained on specific InfoCamere questions. Training took place on Google Colab, so in the cloud, and execution locally with Ollama, without sending documents outside. Out of 100 test questions, 80 answers were correct, an excellent result for a test. In production, though, you would want a deterministic result, 100 out of 100. It was a test, and for now the choice was not to take it forward.",
      nt2_h4:"The first choice is about data",
      nt2_p4:"Before models comes a decision about data: for each type of data and activity, where it can live and what can leave the organization. The AgID guidelines on AI in public administration point this way: choices to be assessed according to risk.",
      page_title_notecloud:"Local AI and cloud in government | Nicolò Forcolin",
      page_description_notecloud:"Public administrations use hybrid systems. What stays in-house, what goes to the cloud, and what I have seen up close.",
      nt3_t:"Power is nothing without control",
      nt3_d:"Benchmarks show a model’s power. The people who use it decide what it is like day to day.",
      nt3_lead:"The people who use a tool decide what it is like day to day. Benchmarks show a model’s power. Pirelli’s 1994 slogan applies here too: “Power is nothing without control.”",
      nt3_h1:"What benchmarks say",
      nt3_p1:"They measure how capable a model is on standard tasks. They are useful for choosing between models. They do not say whether an assistant helps people do their work. In my local AI test, 80 correct answers out of 100 test questions is an excellent result. For a production service, though, you need control: a deterministic result, 100 out of 100.",
      nt3_h2:"What studies say",
      nt3_p2:"Studies on chatbots and enterprise assistants indicate that benchmarks are not enough to predict how satisfied their users are, and that explicit feedback is rare: satisfaction does not show up unless you look for it.",
      nt3_h3:"What I saw myself",
      nt3_p3:"I measured satisfaction with quantitative internal feedback from users, collected over a year on the cases handled in that period. For the enterprise RAG, they said the answers are correct and also link the history of past issues. Today a whole Operating Unit uses it together with its Manager: 14 users, up to 15 questions a day. They were so satisfied that even people who did not use it saw it in their colleagues’ hands and tried it. That word of mouth, more than any score, told me it worked.",
      page_title_notepotenza:"Power is nothing without control | Nicolò Forcolin",
      page_description_notepotenza:"Benchmarks show a model’s power. The people who use it decide what it is like day to day.",
      nt4_t:"Before giving an AI agent access",
      nt4_d:"What to check in an agent that works for you on email, chat and documents: permissions, approvals, where the data goes.",
      nt4_lead:"An AI agent can read, write and sometimes act for you on email, chat and documents. Before giving it access, you should know what it can do, who approves, and where the data ends up. As an example I use Open Executive, an open source project. This note is based on its README, not on a trial.",
      nt4_date:"6 December 2026",
      nt4_see:"I wrote more about data in the note",
      nt4_hd:"What data there is",
      nt4_pd:"The data comes before the agent. You need to understand what it is, how it is organised, and whether it really exists or was lost because someone retired. An agent works on what it finds: if the knowledge was in the head of someone who left, there is nothing to connect.",
      nt4_h1:"What it can read and write",
      nt4_p1:"The README says Open Executive connects to email, chat and document stores, and has an “As you” mode that writes email from the user’s mailbox and sends some of it on its own. For every connected tool you need to know what it reads, whether it only prepares or also acts, and whether it can delete.",
      nt4_h2:"Who approves",
      nt4_p2:"The project has three approval levels, “Careful”, “Balanced” and “Hands-off”, and rules by amount and by person. Actions that need approval land on a “Needs you” card. A permissive level moves responsibility onto the user: start with the most cautious one and loosen it only after seeing what the agent does.",
      nt4_h3:"Where the data goes",
      nt4_p3:"What the agent reads reaches the model provider as part of the prompts. The README warns that hosted compatible servers receive all the data processed. For a company’s or a public body’s data, this is decided beforehand, not afterwards. How much the agent remembers matters too: for notes about people the README gives 90 days by default.",
      nt4_h4:"How to control it and stop it",
      nt4_p4:"Without a shared secret, the project’s MCP endpoint stays open: access configuration is part of the job. You also need to be able to see what the agent did and stop it at once. If either is missing, the agent is not ready to be given access.",
      page_title_noteagenti:"Before giving an AI agent access | Nicolò Forcolin",
      page_description_noteagenti:"What to check in an agent that works for you on email, chat and documents: permissions, approvals, where the data goes.",
      nt5_t:"Which sources to connect to a RAG",
      nt5_d:"Where to start, which kinds of source to connect and how to keep them aligned, starting from an enterprise RAG in production.",
      nt5_lead:"A RAG answers as well as the sources it reads are good. Choosing which to connect, and in what order, is half the work. Here is how I did it for the enterprise RAG.",
      nt5_date:"6 December 2026",
      nt5_h1:"From two collections",
      nt5_p1:"I started from two collections consulted separately: the documentation and the history of incidents. Two RAG systems, one for each, then the unification into a single access point with more sources connected.",
      nt5_h2:"Which kinds of source",
      nt5_p2:"Today the assistant consults four kinds of content: tickets, inventory, documents and procedures. Each one serves a different purpose: tickets tell what has already happened, procedures what to do.",
      nt5_h3:"Only authorised content",
      nt5_p3:"The assistant reads only authorised company content and every answer cites its sources, so the reader can check. Documents are split into portions by paragraph, length and section. Today the search works by words; search by meaning is being built.",
      nt5_h4:"Keeping them aligned",
      nt5_p4:"The sources are all updated together. If two sources disagree, the assistant cites both with the same confidence: that is why cleaning comes before connecting.",
      page_title_notefonti:"Which sources to connect to a RAG | Nicolò Forcolin",
      page_description_notefonti:"Where to start, which kinds of source to connect and how to keep them aligned, starting from an enterprise RAG in production.",
      projects_lead:"The AI projects I follow and the consulting, training and community initiatives that go with them.",
      c1_lead:"An AI assistant that answers from the company’s documents and cites its sources, to handle operational issues and middle-management analyses faster.",
      project_read:"Read the project",
      page_title_privacy:"Privacy notice | Nicolò Forcolin",
      page_description_privacy:"Privacy notice for Nicolò Forcolin’s personal website: aggregated analytics without tracking cookies, and personal data only from the contact form.",
    }
  };

  /* Contatti: costruiti a runtime e mostrati solo dopo un click, per limitare la raccolta automatica. */
  var copyIcon = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
  function copyBtn(value, i18nKey){
    return '<button type="button" class="copy-btn" data-copy-value="' + value.replace(/"/g,"&quot;") + '" data-i18n-aria="' + i18nKey + '">' + copyIcon + '</button>';
  }
  function bindCopyButtons(scope){
    scope.querySelectorAll(".copy-btn").forEach(function(btn){
      btn.addEventListener("click", function(){
        var value = btn.getAttribute("data-copy-value");
        if(navigator.clipboard && navigator.clipboard.writeText){
          navigator.clipboard.writeText(value).then(function(){
            var announcer = document.getElementById("themeAnnouncer");
            if(announcer) announcer.textContent = activeDict().copy_done || "Copiato";
          }).catch(function(){});
        }
      });
    });
  }
  (function(){
    var em = ["nic.forcolin", "gmail.com"].join("@");
    function emailLink(){
      return '<a href="mailto:' + em + '">' + em + "</a>" + copyBtn(em, "copy_email");
    }
    var box = document.getElementById("contactEmail");
    if(box){ box.innerHTML = emailLink(); bindCopyButtons(box); }
    var phoneBox = document.getElementById("contactPhone"), phoneBtn = document.getElementById("contactPhoneShow");
    if(phoneBox && phoneBtn){
      phoneBtn.addEventListener("click", function(){
        var shown = ["347", "9081966"].join(" "), dial = ["+39", "3479081966"].join("");
        phoneBox.innerHTML = '<a href="tel:' + dial + '">' + shown + "</a>" + copyBtn(shown.replace(" ", ""), "copy_phone");
        bindCopyButtons(phoneBox);
        phoneBox.querySelector("a").focus();
      });
    }
  })();

  /* Modulo della pagina contatti: controlli nel browser, invio a /api/contact/send, esito in una riga di stato. */
  (function(){
    var form = document.getElementById("contactForm");
    if(!form) return;
    var status = document.getElementById("contactStatus");
    var button = form.querySelector('button[type="submit"]');
    var FIELDS = ["name", "email", "phone", "message"];
    function say(key){ status.textContent = activeDict()[key] || ""; }
    function value(name){ return (form.elements[name].value || "").trim(); }
    function mark(name, bad){
      var input = form.elements[name], error = document.getElementById("cf-" + name + "-err");
      if(input) input.setAttribute("aria-invalid", bad ? "true" : "false");
      if(error) error.hidden = !bad;
    }
    function check(){
      var bad = [];
      if(value("name").length < 2) bad.push("name");
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value("email"))) bad.push("email");
      if(value("phone") && !/^[+0-9 ()./-]{6,40}$/.test(value("phone"))) bad.push("phone");
      if(value("message").length < 20) bad.push("message");
      FIELDS.forEach(function(name){ mark(name, bad.indexOf(name) >= 0); });
      return bad;
    }
    form.addEventListener("input", function(e){
      if(e.target.getAttribute("aria-invalid") === "true") mark(e.target.name, false);
    });
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var bad = check();
      if(bad.length){ say("contact_status_invalid"); form.elements[bad[0]].focus(); return; }
      button.disabled = true;
      say("contact_status_sending");
      var body = { name: value("name"), email: value("email"), org: value("org"), kind: form.elements.kind.value, phone: value("phone"), message: value("message"), website: form.elements.website.value, lang: lang };
      fetch("/api/contact/send", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
        .then(function(r){ return r.json().catch(function(){ return {}; }).then(function(data){ return { code: r.status, data: data }; }); })
        .then(function(res){
          if(res.code === 200 && res.data.ok){ form.reset(); say("contact_status_ok"); }
          else if(res.code === 429) say("contact_status_rate");
          else if(res.code === 400 && res.data.errors){ res.data.errors.forEach(function(name){ mark(name, true); }); say("contact_status_invalid"); }
          else say("contact_status_error");
        })
        .catch(function(){ say("contact_status_error"); })
        .then(function(){ button.disabled = false; });
    });
  })();

  /* Richiesta della checklist (checklist.html): email e consenso, invio a /api/contact/send, poi compare il link al PDF. */
  (function(){
    var form = document.getElementById("leadForm");
    if(!form) return;
    var status = document.getElementById("leadStatus");
    var button = form.querySelector('button[type="submit"]');
    function say(key){ status.textContent = activeDict()[key] || ""; }
    function mark(name, bad){
      var input = form.elements[name], error = document.getElementById("lf-" + name + "-err");
      if(input) input.setAttribute("aria-invalid", bad ? "true" : "false");
      if(error) error.hidden = !bad;
    }
    function pdf(){ return "checklist-ai-documenti-aziendali-" + (document.documentElement.lang === "it" ? "it" : "en") + ".pdf"; }
    form.addEventListener("input", function(e){
      if(e.target.getAttribute("aria-invalid") === "true") mark(e.target.name, false);
    });
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var email = (form.elements.email.value || "").trim();
      var bad = [];
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) bad.push("email");
      if(!form.elements.consent.checked) bad.push("consent");
      ["email", "consent"].forEach(function(name){ mark(name, bad.indexOf(name) >= 0); });
      if(bad.length){ say("contact_status_invalid"); form.elements[bad[0]].focus(); return; }
      button.disabled = true;
      say("lead_status_sending");
      var lang = document.documentElement.lang === "zh-Hans" ? "zh" : document.documentElement.lang;
      fetch("/api/contact/send", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lead: true, email: email, consent: true, lang: lang, website: form.elements.website.value }) })
        .then(function(r){ return r.json().catch(function(){ return {}; }).then(function(data){ return { code: r.status, data: data }; }); })
        .then(function(res){
          if(res.code === 200 && res.data.ok){
            form.elements.email.value = ""; form.elements.consent.checked = false;
            var a = document.createElement("a"); a.href = pdf(); a.download = ""; document.body.appendChild(a); a.click(); a.remove(); say("lead_status_ok");
          }
          else if(res.code === 429) say("contact_status_rate");
          else if(res.code === 400 && res.data.errors){ res.data.errors.forEach(function(name){ mark(name, true); }); say("contact_status_invalid"); }
          else say("contact_status_error");
        })
        .catch(function(){ say("contact_status_error"); })
        .then(function(){ button.disabled = false; });
    });
  })();

  /* Test di prontezza all'AI (test-ai.html): somma delle otto risposte (0–3 ciascuna) e fascia del risultato. */
  (function(){
    var form = document.getElementById("readinessForm");
    if(!form) return;
    var result = document.getElementById("tsResult");
    var band = document.getElementById("tsBand");
    var score = document.getElementById("tsScore");
    var advice = document.getElementById("tsAdvice");
    var error = document.getElementById("ts-err");
    var bands = [{ max: 7, key: "ts_b1" }, { max: 15, key: "ts_b2" }, { max: 24, key: "ts_b3" }];
    function setText(el, key){ el.setAttribute("data-i18n", key); el.textContent = activeDict()[key] || ""; }
    form.addEventListener("change", function(e){
      var group = e.target.closest(".ts-q");
      if(group) group.removeAttribute("aria-invalid");
      if(!form.querySelector('.ts-q[aria-invalid="true"]')) error.hidden = true;
    });
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var total = 0, missing = [];
      for(var i = 1; i <= 8; i++){
        var checked = form.querySelector('input[name="q' + i + '"]:checked');
        var group = document.getElementById("ts-q" + i);
        if(checked){ total += Number(checked.value); group.removeAttribute("aria-invalid"); }
        else { missing.push(i); group.setAttribute("aria-invalid", "true"); }
      }
      if(missing.length){
        error.hidden = false;
        form.querySelector('input[name="q' + missing[0] + '"]').focus();
        return;
      }
      error.hidden = true;
      var hit = bands.filter(function(b){ return total <= b.max; })[0];
      setText(band, hit.key + "_t");
      setText(advice, hit.key + "_d");
      score.textContent = total + " / 24";
      result.hidden = false;
      band.focus();
    });
  })();

  /* Il tema segue le preferenze del browser (CSS); si ignorano quelle salvate da versioni precedenti. */
  try { localStorage.removeItem("nfTheme"); } catch(e) {}

  var root = document.documentElement;
  /* Larghezza della barra di scorrimento, per le righe a tutta larghezza (100vw). */
  function syncScrollbar(){ root.style.setProperty("--sb", (window.innerWidth - root.clientWidth) + "px"); }
  syncScrollbar();
  window.addEventListener("resize", syncScrollbar);
  var LANG_KEY = "nfLang";
  var savedLang = null;
  /* La scelta IT/EN vale solo per la visita in corso (sessionStorage): a ogni
     nuova visita il sito segue di nuovo la lingua del browser. Le scelte salvate
     in modo permanente dalle versioni precedenti vengono cancellate. */
  try{ localStorage.removeItem(LANG_KEY); }catch(e){}
  try{ savedLang = sessionStorage.getItem(LANG_KEY); }catch(e){}
  /* Senza una scelta salvata, chi non ha il browser in italiano vede il sito in inglese. */
  var browserLang = ((navigator.languages && navigator.languages[0]) || navigator.language || "it").toLowerCase();
  /* Italiano e inglese stanno in questo file; il cinese è in un file a parte,
     caricato solo quando serve. Il cinese tradizionale non c'è: chi lo usa vede l'inglese. */
  var EXTRA_LANGS = { zh: "i18n-zh.js" };
  var HTML_LANG = { it: "it", en: "en", zh: "zh-Hans" };
  function browserChoice(){
    if(browserLang.indexOf("it") === 0) return "it";
    if(/^zh(-(cn|sg|hans))?$/.test(browserLang)) return "zh";
    return "en";
  }
  var lang = HTML_LANG[savedLang] ? savedLang : browserChoice();
  function activeDict(){
    return i18n[lang] || (window.NF_I18N && window.NF_I18N[lang]) || i18n.en;
  }
  function setLang(next){
    lang = next;
    if(i18n[lang] || !EXTRA_LANGS[lang] || (window.NF_I18N && window.NF_I18N[lang])){ applyLang(); return; }
    var tag = document.createElement("script");
    tag.src = EXTRA_LANGS[lang];
    tag.onload = applyLang;
    tag.onerror = function(){ lang = "en"; applyLang(); };
    document.head.appendChild(tag);
  }
  /* Ogni pagina dichiara data-page sul body; la home usa le chiavi senza suffisso. */
  var page = document.body.getAttribute("data-page");
  var suffix = (page && page !== "home") ? "_" + page : "";

  /* ---- paragrafo di presentazione nella home ---- */
  var introEl = document.getElementById("heroIntro");
  /* La firma sta nel blocco di presentazione, tra il sottotitolo e il bottone: la si tiene da parte e la si rimette dopo il rendering. */
  var signatureEl = introEl ? introEl.querySelector(".hero-signature") : null;
  function renderIntro(){
    if(!introEl) return;
    introEl.textContent = "";
    activeDict().hero_intro.forEach(function(segs){
      var para = document.createElement("p");
      segs.forEach(function(seg){
        if(seg.href){
          var a = document.createElement("a");
          a.href = seg.href;
          /* Link esterni in una nuova scheda; quelli interni restano nella stessa e prendono lo stile dei link della home, o del bottone principale se segnati con cta. */
          if(/^https?:/.test(seg.href)){
            a.target = "_blank";
            a.rel = "noopener noreferrer";
          }else{
            a.className = seg.cta ? "cta-button" : "home-text-link";
          }
          a.textContent = seg.t;
          para.appendChild(a);
        }else if(seg.b){
          var strong = document.createElement("strong");
          strong.textContent = seg.t;
          para.appendChild(strong);
        }else{
          para.appendChild(document.createTextNode(seg.t));
        }
      });
      introEl.appendChild(para);
    });
    if(signatureEl && introEl.children.length > 2) introEl.insertBefore(signatureEl, introEl.children[2]);
  }

  /* ---- lingua ---- */
  function applyLang(){
    root.lang = HTML_LANG[lang];
    var dict = activeDict();
    if(dict["page_title" + suffix]) document.title = dict["page_title" + suffix];
    var pageDescription = document.querySelector('meta[name="description"]');
    if(pageDescription && dict["page_description" + suffix]) pageDescription.setAttribute("content", dict["page_description" + suffix]);
    document.querySelectorAll("[data-i18n]").forEach(function(el){
      var k = el.getAttribute("data-i18n");
      var alt = (el.getAttribute("data-i18n-hash") || "").split(":");
      if(alt[0] && location.hash === "#" + alt[0]) k = alt[1];
      if(dict[k] !== undefined){ el.textContent = dict[k].replace("{year}", new Date().getFullYear()); }
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function(el){
      var k = el.getAttribute("data-i18n-aria");
      if(dict[k] !== undefined){ el.setAttribute("aria-label", dict[k]); }
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function(el){
      var k = el.getAttribute("data-i18n-alt");
      if(dict[k] !== undefined){ el.setAttribute("alt", dict[k]); }
    });
    document.querySelectorAll(".lang-btn").forEach(function(b){
      var selected = b.getAttribute("data-lang") === lang;
      b.classList.toggle("on", selected);
      b.setAttribute("aria-pressed", String(selected));
      if(selected){
      }
    });
    renderIntro();
  }
  if(document.querySelector("[data-i18n-hash]")) window.addEventListener("hashchange", applyLang);
  document.querySelectorAll(".lang-btn").forEach(function(b){
    b.addEventListener("click", function(){
      try{ sessionStorage.setItem(LANG_KEY, b.getAttribute("data-lang")); }catch(e){}
      setLang(b.getAttribute("data-lang"));
    });
  });

  // Informativa privacy: la sezione indicata nell'indirizzo (es. #modulo) si apre da sola.
  function openPrivacyTarget(){
    var t = location.hash ? document.getElementById(location.hash.slice(1)) : null;
    if(t && t.tagName === "DETAILS"){ t.open = true; t.scrollIntoView(); }
  }
  openPrivacyTarget();
  window.addEventListener("hashchange", openPrivacyTarget);

  setLang(lang);
})();

// Numeri della home: entrano una sola volta appena la loro fascia compare a schermo (anche solo il margine in alto,
// come quando si torna indietro da un'altra pagina), sfalsati di 50ms,
// e contano da 0 al valore (700ms, una volta sola; con movimento ridotto restano fermi).
(function () {
  function countUp(list) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    list.querySelectorAll("strong").forEach(function (el) {
      var m = /^(\d+)(.*)$/.exec(el.textContent);
      if (!m) return;
      var end = +m[1], suffix = m[2], start = null;
      function step(ts) {
        if (start === null) start = ts;
        var p = Math.min((ts - start) / 700, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }
  var list = document.querySelector(".home-stats-list");
  if (!list || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("stats-anim");
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { list.classList.add("is-in"); io.disconnect(); countUp(list); }
    });
  }, { threshold: 0 });
  io.observe(list.closest(".home-stats") || list);
})();

// Elenchi della home: le voci entrano una sola volta quando la sezione arriva a schermo,
// sfalsate di 50ms (solo opacità e un piccolo scarto verticale; con movimento ridotto solo opacità).
(function () {
  var lists = document.querySelectorAll(".home-recog .home-project-list, .home-areas .home-project-list, .home-notes .home-project-list, .home-how-steps");
  if (!lists.length || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("list-anim");
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  lists.forEach(function (l) { io.observe(l); });
})();

// Freccia dell'apertura: fissa in basso, visibile solo finché l'apertura è a schermo.
(function () {
  var arrow = document.querySelector(".hero-more");
  var hero = document.querySelector(".hero");
  if (!arrow || !hero || !("IntersectionObserver" in window)) return;
  new IntersectionObserver(function (entries) {
    arrow.classList.toggle("is-on", entries[0].isIntersecting);
  }, { threshold: 0.5 }).observe(hero);
})();
