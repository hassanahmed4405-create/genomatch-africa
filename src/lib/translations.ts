export type Language = 'en' | 'yo' | 'ha' | 'ig';

export interface TranslationContent {
  title: string;
  subtitle: string;
  checkCompatibility: string;
  selectGenotypes: string;
  yourGenotype: string;
  partnerGenotype: string;
  checkButton: string;
  results: string;
  shareResult: string;
  askAboutResult: string;
  explanationLabel: string;
  possibleGenotypesLabel: string;
  practicalAdviceLabel: string;
  riskMatrixLabel: string;
  safe: string;
  caution: string;
  highRisk: string;
  learnMore: string;
  whatIsSCD: string;
  whatIsSCDText: string;
  aaVsAs: string;
  aaVsAsText: string;
  whyTestEarly: string;
  whyTestEarlyText: string;
  medicalDisclaimer: string;
  disclaimerText: string;
  footerText: string;
  chatWelcome: string;
  chatPlaceholder: string;
  scdRiskTitle: string;
  resultSafeExpl: string;
  resultSafeAdvice: string;
  resultCautionExpl: (risk: number) => string;
  resultCautionAdvice: string;
  resultHighExpl: (risk: number) => string;
  resultHighAdvice: string;
  aiResponseAS: string;
  aiResponseManage: string;
  aiResponseDefault: string;
}

export const translations: Record<Language, TranslationContent> = {
  en: {
    title: "GenoMatch Africa",
    subtitle: "Protecting Nigerian Families",
    checkCompatibility: "Check Compatibility",
    selectGenotypes: "Select genotypes to see the risk level of having children with Sickle Cell Disease.",
    yourGenotype: "Your Genotype",
    partnerGenotype: "Partner's Genotype",
    checkButton: "Check Compatibility",
    results: "Results",
    shareResult: "Share Result",
    askAboutResult: "Ask AI about this result",
    explanationLabel: "Explanation",
    possibleGenotypesLabel: "Possible Child Genotypes",
    practicalAdviceLabel: "Practical Advice",
    riskMatrixLabel: "Risk Matrix Summary",
    safe: "Safe",
    caution: "Caution",
    highRisk: "High Risk",
    learnMore: "Learn More",
    whatIsSCD: "What is SCD?",
    whatIsSCDText: "Sickle Cell Disease is a genetic blood disorder where red blood cells become C-shaped (sickle) and can get stuck in small vessels.",
    aaVsAs: "Genotype AA vs AS",
    aaVsAsText: "AA is the normal genotype. AS is the trait (carrier); AS individuals are healthy but can pass the 'S' gene to offspring.",
    whyTestEarly: "Why test early?",
    whyTestEarlyText: "Knowing your genotype before choosing a partner helps in making informed decisions for future families.",
    medicalDisclaimer: "Medical Disclaimer",
    disclaimerText: "This is an educational tool only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a doctor or genetic counselor.",
    footerText: "Supporting SCD awareness in Nigeria.",
    chatWelcome: "Hello! I'm GenoBot. I can help explain your compatibility results or answer questions about Sickle Cell Disease. How can I help today?",
    chatPlaceholder: "Ask about your result...",
    scdRiskTitle: "% SCD Risk for each child",
    resultSafeExpl: "There is a 0% chance of your children having Sickle Cell Disease (SS or SC).",
    resultSafeAdvice: "You are compatible for marriage. Your children may carry the trait (AS or AC) but will not suffer from the disease.",
    resultCautionExpl: (risk: number) => `There is a ${risk}% chance of your children having Sickle Cell Disease (SS or SC).`,
    resultCautionAdvice: "Strongly recommend genetic counseling. There is a significant risk that needs careful consideration.",
    resultHighExpl: (risk: number) => `There is a ${risk}% chance of your children having Sickle Cell Disease (SS or SC).`,
    resultHighAdvice: "High risk detected. Consult a medical professional and genetic counselor before proceeding. Prenatal testing may be discussed.",
    aiResponseAS: "The 'AS' genotype means the person carries the sickle cell trait. They don't have the disease, but they can pass the 'S' gene to their children.",
    aiResponseManage: "Managing SCD involves regular checkups, staying hydrated, avoiding extreme temperatures, and sometimes medications like Hydroxyurea as prescribed by a hematologist.",
    aiResponseDefault: "That's a great question. Sickle cell inheritance is based on the alleles passed from both parents. For more detailed medical advice, always consult a professional.",
  },
  yo: {
    title: "GenoMatch Africa",
    subtitle: "Didaabobo Awon Ebí Naijiria",
    checkCompatibility: "Ṣayẹwo Ibamu",
    selectGenotypes: "Yan iru eje re lati ri ipele ewu nini awon omo pelu Arun Sẹẹli Sẹẹli.",
    yourGenotype: "Iru Eje Re",
    partnerGenotype: "Iru Eje Ololufe Re",
    checkButton: "Ṣayẹwo Ibamu",
    results: "Awọn abajade",
    shareResult: "Pin Esi",
    askAboutResult: "Beere AI nipa abajade yii",
    explanationLabel: "Alaye",
    possibleGenotypesLabel: "Iru Eje Omo Ti O Le Wa",
    practicalAdviceLabel: "Imọran to wulo",
    riskMatrixLabel: "Akopọ Matrix Ewu",
    safe: "Ailewu",
    caution: "Iṣọra",
    highRisk: "Ewu giga",
    learnMore: "Kọ ẹkọ diẹ sii",
    whatIsSCD: "Kini SCD?",
    whatIsSCDText: "Arun Sẹẹli Sẹẹli jẹ rudurudu ẹjẹ jiini nibiti awọn sẹẹli ẹjẹ pupa ti di apẹrẹ-C (sẹẹli) ti wọn le di sinu awọn ohun elo kekere.",
    aaVsAs: "Genotype AA vs AS",
    aaVsAsText: "AA jẹ genotype deede. AS jẹ ami (ti ngbe); Awọn eniyan AS ni ilera ṣugbọn wọn le kọja jiini 'S' si awọn ọmọ.",
    whyTestEarly: "Kilode ti o fi ṣe ayẹwo ni kutukutu?",
    whyTestEarlyText: "Mọ genotype rẹ ṣaaju yiyan alabaṣepọ ṣe iranlọwọ ni ṣiṣe awọn ipinnu alaye fun awọn idile iwaju.",
    medicalDisclaimer: "Ikọsilẹ Iṣoogun",
    disclaimerText: "Eyi jẹ ohun elo ẹkọ nikan. Kii ṣe aropo fun imọran iṣoogun ọjọgbọn, ayẹwo, tabi itọju. Nigbagbogbo kan si dokita tabi oludamọran jiini.",
    footerText: "Atileyin fun imọ Sẹẹli Sẹẹli ni Naijiria.",
    chatWelcome: "Pẹlẹ o! Emi ni GenoBot. Mo le ṣe iranlọwọ lati ṣalaye awọn abajade rẹ tabi dahun awọn ibeere nipa arun Sickle Cell. Bawo ni mo ṣe le ṣe iranlọwọ loni?",
    chatPlaceholder: "Beere ibeere kan...",
    scdRiskTitle: "% Ewu SCD fun ọmọ kọọkan",
    resultSafeExpl: "O ṣeeṣe 0% wa ti awọn ọmọ rẹ yoo ni Arun Sẹẹli Sẹẹli (SS tabi SC).",
    resultSafeAdvice: "O ni ibamu fun igbeyawo. Awọn ọmọ rẹ le gbe ami naa (AS tabi AC) ṣugbọn wọn kii yoo jiya lati arun na.",
    resultCautionExpl: (risk: number) => `O ṣeeṣe ${risk}% wa ti awọn ọmọ rẹ yoo ni Arun Sẹẹli Sẹẹli (SS tabi SC).`,
    resultCautionAdvice: "Ṣeduro imọran jiini ni iyanju. Ewu nla wa ti o nilo akiyesi ṣọra.",
    resultHighExpl: (risk: number) => `O ṣeeṣe ${risk}% wa ti awọn ọmọ rẹ yoo ni Arun Sẹẹli Sẹẹli (SS tabi SC).`,
    resultHighAdvice: "Ewu giga ti wa ni awari. Kan si alamọdaju iṣoogun ati oludamọran jiini ṣaaju gbigbe siwaju. Ayẹwo oyun ni a le sọrọ nipa rẹ.",
    aiResponseAS: "Genotype 'AS' tumọ si pe eniyan n gbe ami sẹẹli sẹẹli. Wọn ko ni arun na, ṣugbọn wọn le kọja jiini 'S' si awọn ọmọ wọn.",
    aiResponseManage: "Ṣiṣakoso SCD pẹlu awọn ayẹwo deede, gbigbe omi pupọ, yago fun awọn iwọn otutu to gaju, ati nigba miiran awọn oogun bii Hydroxyurea gẹgẹbi alamọja hematologist ti paṣẹ.",
    aiResponseDefault: "Iyẹn jẹ ibeere nla. Ajogunba sẹẹli sẹẹli da lori awọn alleles ti o kọja lati ọdọ awọn obi mejeeji. Fun imọran iṣoogun alaye diẹ sii, kan si alamọdaju nigbagbogbo.",
  },
  ha: {
    title: "GenoMatch Africa",
    subtitle: "Kare Iyalan Najeriya",
    checkCompatibility: "Duba dacewa",
    selectGenotypes: "Zaɓi nau'in jinin ku don ganin matakin haɗarin samun yara masu ciwon Sickle Cell.",
    yourGenotype: "Nau'in Halittar ku (Genotype)",
    partnerGenotype: "Nau'in Halittar Abokin tarayya",
    checkButton: "Duba dacewa",
    results: "Sakamako",
    shareResult: "Raba Sakamako",
    askAboutResult: "Tambayi AI game da wannan sakamakon",
    explanationLabel: "Bayani",
    possibleGenotypesLabel: "Nau'in Halittar yara da ka iya kasancewa",
    practicalAdviceLabel: "Shawarwari masu amfani",
    riskMatrixLabel: "Takaitaccen Matrix na Hadarin",
    safe: "Lafiya",
    caution: "Gargaɗi",
    highRisk: "Babban Haɗari",
    learnMore: "Ƙara Koyo",
    whatIsSCD: "Menene SCD?",
    whatIsSCDText: "Ciwon Sickle Cell wani yanayin jini ne na gado inda kwayoyin halittar jini ke zama siffar-C kuma suna iya makalewa a kananan hanyoyin jini.",
    aaVsAs: "Genotype AA vs AS",
    aaVsAsText: "AA shine genotype na yau da kullun. AS shine trait (carrier); Mutanen AS suna da lafiya amma suna iya tura kwayar halittar 'S' ga 'ya'yansu.",
    whyTestEarly: "Me yasa duba da wuri?",
    whyTestEarlyText: "Sanin nau'in halittar ku kafin zabar abokin tarayya yana taimakawa wajen yanke shawara mai kyau ga iyalai na gaba.",
    medicalDisclaimer: "Bayanin Lafiya",
    disclaimerText: "Wannan kayan aikin ilimi ne kawai. Ba madadin shawarar likita ba ne, ganowa, ko magani. Koyaushe tuntuɓi likita.",
    footerText: "Tallafawa wayar da kan Sickle Cell a Najeriya.",
    chatWelcome: "Sannu! Ni ne GenoBot. Zan iya taimaka maka bayyana sakamakonku ko amsa tambayoyi game da Sickle Cell. Ta yaya zan iya taimaka muku yau?",
    chatPlaceholder: "Yi tambaya...",
    scdRiskTitle: "% Haɗarin SCD ga kowane yaro",
    resultSafeExpl: "Akwai damar 0% na yaranku suna da Ciwon Sickle Cell (SS ko SC).",
    resultSafeAdvice: "Kuna dace da aure. Yaranku na iya ɗaukar trait (AS ko AC) amma ba za su sha wahala daga cutar ba.",
    resultCautionExpl: (risk: number) => `Akwai damar ${risk}% na yaranku suna da Ciwon Sickle Cell (SS ko SC).`,
    resultCautionAdvice: "Ana ba da shawarar neman shawarar kwayoyin halitta da ƙarfi. Akwai babban haɗari wanda ke buƙatar yin la'akari sosai.",
    resultHighExpl: (risk: number) => `Akwai damar ${risk}% na yaranku suna da Ciwon Sickle Cell (SS ko SC).`,
    resultHighAdvice: "An gano babban haɗari. Tuntuɓi ƙwararren likita da mai ba da shawara kan kwayoyin halitta kafin ci gaba. Ana iya tattauna gwajin kafin haihuwa.",
    aiResponseAS: "Nau'in halitta na 'AS' yana nufin mutum yana ɗauke da trait ɗin sickle cell. Ba su da cutar, amma za su iya tura kwayar halittar 'S' ga 'ya'yansu.",
    aiResponseManage: "Gudanar da SCD ya haɗa da duba lafiya akai-akai, shan ruwa sosai, guje wa matsanancin yanayin zafi, da wani lokacin magunguna kamar Hydroxyurea kamar yadda likitan jini ya umarta.",
    aiResponseDefault: "Wannan babbar tambaya ce. Gadon sickle cell ya dogara ne akan alleles da aka tura daga iyaye biyu. Don ƙarin cikakken shawarar likita, koyaushe tuntuɓi ƙwararre.",
  },
  ig: {
    title: "GenoMatch Africa",
    subtitle: "Nchedo Ezinaụlọ Naijiria",
    checkCompatibility: "Lelee Ndakọrịta",
    selectGenotypes: "Họrọ ụdị ọbara gị ka ị hụ ogo ihe egwu dị n'inwe ụmụ nwere Ọrịa Sickle Cell.",
    yourGenotype: "Genotype Gị",
    partnerGenotype: "Genotype Onye ọlụ gị",
    checkButton: "Lelee Ndakọrịta",
    results: "Nsonaazụ",
    shareResult: "Kesaa Ihe Rụpụtara",
    askAboutResult: "Jụọ AI banyere nsonaazụ a",
    explanationLabel: "Nkọwa",
    possibleGenotypesLabel: "Genotype ụmụaka nwere ike inwe",
    practicalAdviceLabel: "Ndụmọdụ bara uru",
    riskMatrixLabel: "Nchịkọta Matrix Ihe Egwu",
    safe: "Nchekwa",
    caution: "Kpachara anya",
    highRisk: "Ihe Egwu Dị Elu",
    learnMore: "Mụtakwuo ihe",
    whatIsSCD: "Gịnị bụ SCD?",
    whatIsSCDText: "Ọrịa Sickle Cell bụ ọrịa ọbara mkpụrụ ndụ ihe nketa ebe sel ọbara uhie na-aghọ ụdị-C (sickle) ma nwee ike ịrapagidesi ike n'ime obere arịa ọbara.",
    aaVsAs: "Genotype AA vs AS",
    aaVsAsText: "AA bụ genotype nkịtị. AS bụ trait (carrier); Ndị AS nwere ahụ ike mana ha nwere ike ịnyefe mkpụrụ ndụ 'S' nye ụmụ ha.",
    whyTestEarly: "Gịnị kpatara eji elele anya n'oge?",
    whyTestEarlyText: "Ịmara genotype gị tupu ị họrọ onye ga-abụ onye òtù ọlụ gị na-enyere aka n'ime mkpebi ama ama maka ezinụlọ n'ọdịnihu.",
    medicalDisclaimer: "Nkwupụta Ahụike",
    disclaimerText: "Nke a bụ ngwa ọrụ mmụta naanị. Ọ bụghị ihe na-anọchi anya ndụmọdụ ahụike ọkachamara. Kpọtụrụ dọkịta mgbe niile.",
    footerText: "Na-akwado mmata Sickle Cell na Nigeria.",
    chatWelcome: "Ndewo! Abụ m GenoBot. Enwere m ike inyere gị aka kọwaa nsonaazụ gị ma ọ bụ zaa ajụjụ gbasara Sickle Cell. Kedu otu m ga-esi nyere gị aka taa?",
    chatPlaceholder: "Jụọ ajụjụ...",
    scdRiskTitle: "% Ihe egwu SCD maka nwa ọ bụla",
    resultSafeExpl: "Enwere 0% ohere nke ụmụ gị nwere Ọrịa Sickle Cell (SS ma ọ bụ SC).",
    resultSafeAdvice: "Ị tozuru maka alụmdi na nwunye. Ụmụ gị nwere ike iburu trait (AS ma ọ bụ AC) mana ha agaghị arịa ọrịa ahụ.",
    resultCautionExpl: (risk: number) => `Enwere ${risk}% ohere nke ụmụ gị nwere Ọrịa Sickle Cell (SS ma ọ bụ SC).`,
    resultCautionAdvice: "Na-atụ aro ndụmọdụ gbasara mkpụrụ ndụ ihe nketa. Enwere nnukwu ihe egwu chọrọ nlebara anya nke ọma.",
    resultHighExpl: (risk: number) => `Enwere ${risk}% ohere nke ụmụ gị nwere Ọrịa Sickle Cell (SS ma ọ bụ SC).`,
    resultHighAdvice: "Achọpụtara nnukwu ihe egwu. Gakwuru onye ọkachamara ahụike na onye ndụmọdụ gbasara mkpụrụ ndụ ihe nketa tupu ị gaba n'ihu. Enwere ike ikwurịta ule tupu amuo nwa.",
    aiResponseAS: "Genotype 'AS' pụtara na onye ahụ nwere trait sickle cell. Ha enweghị ọrịa ahụ, mana ha nwere ike ịnyefe mkpụrụ ndụ 'S' nye ụmụ ha.",
    aiResponseManage: "Ijikwa SCD gụnyere nlele mgbe niile, ịṅụ mmiri nke ọma, izere okpomọkụ dị oke egwu, na mgbe ụfọdụ ọgwụ ndị dị ka Hydroxyurea dị ka onye dọkịta hematologist nyere n'iwu.",
    aiResponseDefault: "Nke ahụ bụ ajụjụ magburu onwe ya. Ihe nketa sickle cell dabere na alleles sitere n'aka nne na nna abụọ. Maka ndụmọdụ ahụike zuru ezu, gakwuru onye ọkachamara mgbe niile.",
  },
};
