/* EVENTI ACADEMY - Calendario unificato dicembre 2026
   URL non completi nel testo originale sono lasciati vuoti, non inventati.
   Pausa Natale originale dal 16/12/2026 al 10/01/2027.
*/

var VACANZE = [
  { tipo:"estate", inizio:"01/08/2026", fine:"31/08/2026" },
  { tipo:"natale", inizio:"16/12/2026", fine:"10/01/2027" },
  { tipo:"pasqua", inizio:"02/04/2027", fine:"06/04/2027" },
];

var WEBINAR = [
  { data:"01/12/2026", ora_inizio:"10:00", ora_fine:"11:00", titolo:"Overview", link:"https://academy.wolterskluwer.it/learn/learning-plans/55/overview/courses/928/overview-del-01122026?utm_source=calendario_eventi&utm_medium=link&utm_campaign=q1_202612" },
  { data:"01/12/2026", ora_inizio:"11:15", ora_fine:"12:15", titolo:"Contabilità IVA base", link:"https://academy.wolterskluwer.it/learn/learning-plans/46/contabilita-iva-base/courses/929/contabilita-iva-base-del-01122026?utm_source=calendario_eventi&utm_medium=link&utm_campaign=q1_202612" },
  { data:"02/12/2026", ora_inizio:"14:30", ora_fine:"15:30", titolo:"Contabilità Generale Base ed Estratto Conto", link:"https://academy.wolterskluwer.it/learn/learning-plans/79/contabilita-generale-base-ed-estratto-conto/courses/930/contabilita-generale-base-ed-estratto-conto-del-02122026?utm_source=calendario_eventi&utm_medium=link&utm_campaign=q1_202612" },
  { data:"03/12/2026", ora_inizio:"10:00", ora_fine:"11:00", titolo:"Contabilità IVA avanzata", link:"https://academy.wolterskluwer.it/learn/learning-plans/45/contabilita-iva-avanzata/courses/931/contabilita-iva-avanzata-del-03122026?utm_source=calendario_eventi&utm_medium=link&utm_campaign=q1_202612" },
  { data:"03/12/2026", ora_inizio:"11:15", ora_fine:"12:15", titolo:"Immobili e IMU", link:"https://academy.wolterskluwer.it/learn/learning-plans/49/immobiliimu/courses/932/immobili-e-imu-del-03122026?utm_source=calendario_eventi&utm_medium=link&utm_campaign=q1_202612" },
  { data:"09/12/2026", ora_inizio:"10:00", ora_fine:"11:00", titolo:"Attivazioni e Servizi Smart", link:"https://academy.wolterskluwer.it/learn/learning-plans/99/attivazioni-e-servizi-smart/courses/940/attivazioni-e-servizi-smart-del-09122026?utm_source=calendario_eventi&utm_medium=link&utm_campaign=q1_202612" },
  { data:"09/12/2026", ora_inizio:"14:30", ora_fine:"15:30", titolo:"Liquidazione IVA/Ritenute acconto/F24", link:"https://academy.wolterskluwer.it/learn/learning-plans/50/liquidazione-iva-ritenute-acconto-f24/courses/937/liquidazione-ivaritenute-accontof24-del-09122026?utm_source=calendario_eventi&utm_medium=link&utm_campaign=q1_202612" },
  { data:"10/12/2026", ora_inizio:"10:00", ora_fine:"11:00", titolo:"Immobili e IMU", link:"https://academy.wolterskluwer.it/learn/learning-plans/49/immobiliimu/courses/933/immobili-e-imu-del-10122026?utm_source=calendario_eventi&utm_medium=link&utm_campaign=q1_202612" },
  { data:"14/12/2026", ora_inizio:"10:00", ora_fine:"11:00", titolo:"Adempimenti periodici Lipe/Intrastat/Autofatture", link:"https://academy.wolterskluwer.it/learn/learning-plans/37/adempimenti-periodici-lipeintrastatautofatture/courses/938/adempimenti-periodici-lipeintrastatautofatture-del-14122026?utm_source=calendario_eventi&utm_medium=link&utm_campaign=q1_202612" },
  { data:"14/12/2026", ora_inizio:"11:15", ora_fine:"12:15", titolo:"Gestione deleghe", link:"https://academy.wolterskluwer.it/learn/learning-plans/48/gestione-deleghe/courses/939/gestione-deleghe-del-14122026?utm_source=calendario_eventi&utm_medium=link&utm_campaign=q1_202612" },
  { data:"15/12/2026", ora_inizio:"10:00", ora_fine:"11:00", titolo:"Immobili e IMU", link:"https://academy.wolterskluwer.it/learn/learning-plans/49/immobiliimu/courses/934/immobili-e-imu-del-15122026?utm_source=calendario_eventi&utm_medium=link&utm_campaign=q1_202612" },
  { data:"15/12/2026", ora_inizio:"11:15", ora_fine:"12:15", titolo:"Ammortamenti e scritture di chiusura esercizio", link:"https://academy.wolterskluwer.it/learn/learning-plans/100/ammortamenti-e-scritture-di-chiusura-esercizio/courses/943/ammortamenti-e-scritture-di-chiusura-esercizio-del-15122026?utm_source=calendario_eventi&utm_medium=link&utm_campaign=q1_202612" },
  { data:"16/12/2026", ora_inizio:"10:00", ora_fine:"11:00", titolo:"Gestione acconto IVA e Telematici", link:"https://academy.wolterskluwer.it/learn/learning-plans/101/gestione-acconto-iva-e-telematici?utm_source=calendario_eventi&utm_medium=link&utm_campaign=q1_202612" },
];

var QA = [
  { data:"04/12/2026", ora_inizio:"10:00", ora_fine:"11:00", titolo:"Sessione di Q&A", link:"https://academy.wolterskluwer.it/learn/learning-plans/76/sessione-di-qa/courses/935/sessione-di-qa-del-04122026?utm_source=calendario_eventi&utm_medium=link&utm_campaign=q1_202612" },
  { data:"10/12/2026", ora_inizio:"15:00", ora_fine:"16:00", titolo:"Sessione di Q&A Revisya", link:"https://academy.wolterskluwer.it/learn/learning-plans/84/sessione-di-qa-revisya/courses/941/sessione-di-qa-revisya-del-10122026?utm_source=calendario_eventi&utm_medium=link&utm_campaign=q1_202612" },
  { data:"11/12/2026", ora_inizio:"10:00", ora_fine:"11:00", titolo:"Sessione di Q&A", link:"https://academy.wolterskluwer.it/learn/learning-plans/76/sessione-di-qa/courses/936/sessione-di-qa-del-11122026?utm_source=calendario_eventi&utm_medium=link&utm_campaign=q1_202612" },
];

var TALKS = [
  { data:"10/12/2026", ora_inizio:"11:15", ora_fine:"12:15", titolo:"Genya Risponde: scopri Genya Expert AI e la Riconciliazione Bancaria attraverso casi pratici", link:"https://academy.wolterskluwer.it/learn/learning-plans/102/genya-risponde-scopri-genya-expert-ai-e-la-riconciliazione-bancaria-attraverso-casi-pratici/courses/944/genya-risponde-scopri-genya-expert-ai-e-la-riconciliazione-bancaria-attraverso-casi-pratici?utm_source=calendario_eventi&utm_medium=link&utm_campaign=q1_202612" },
  { data:"18/12/2026", ora_inizio:"11:00", ora_fine:"12:00", titolo:"Presenza sul web e comunicazione del commercialista 3.0", link:"https://academy.wolterskluwer.it/learn/courses/899/18122026-presenza-sul-web-e-comunicazione-del-commercialista-30-del-158122026?utm_source=calendario_eventi&utm_medium=link&utm_campaign=q1_202612" },
];

var WEBINAR_ARCA = [
  { data:"12/11/2026", ora_inizio:"11:00", ora_fine:"12:00", titolo:"Novità release di Arca Evolution", link:"https://academy.wolterskluwer.it/learn/courses/824/webinar-novita-release-del-12112026" },
  { data:"23/11/2026", ora_inizio:"11:00", ora_fine:"12:00", titolo:"Valorizzazioni di magazzino", link:"https://academy.wolterskluwer.it/learn/courses/825/valorizzazioni-di-magazzino-del-26112026" },
  { data:"21/12/2026", ora_inizio:"11:00", ora_fine:"12:00", titolo:"Procedure di fine anno – contabilità e magazzino", link:"https://academy.wolterskluwer.it/learn/courses/827/procedure-di-fine-anno-contabilita-e-magazzino-del-22122026" },
];

var QA_ARCA = [
];

var TALKS_ARCA = [
{ data:"06/10/2026", ora_inizio:"11:00", ora_fine:"12:00", titolo:"", 																							link:"" },
{ data:"05/11/2026", ora_inizio:"15:00", ora_fine:"16:00", titolo:"L'azienda che funziona anche quando non ci sei: l'arte dell'organizzazione e della delega", 	link:"https://zoom.us/webinar/register/WN_O_8dYekwRDuE1ZgibhRp-w#/registration" },
{ data:"16/12/2026", ora_inizio:"15:00", ora_fine:"16:00", titolo:"Capitale tecnologico e capitale umano per la competitività delle PMI italiane: digitalizzazione e formazione", link:"https://zoom.us/webinar/register/WN_nlZhYdqSTE6asdRKcOM99Q" },
];
