export type Language = 'en' | 'yo' | 'ha' | 'ig';

export interface Translations {
  title: string;
  subtitle: string;
  checkCompatibility: string;
  selectGenotypes: string;
  yourGenotype: string;
  partnerGenotype: string;
  checkButton: string;
  results: string;
  shareResult: string;
  askAI: string;
  explanation: string;
  possibleGenotypes: string;
  practicalAdvice: string;
  riskMatrix: string;
  safe: string;
  caution: string;
  highRisk: string;
  learnMore: string;
  medicalDisclaimerTitle: string;
  medicalDisclaimerText: string;
  footerText: string;
  scdRiskTitle: string;
  scdRiskText: string;
  learnMoreItems: {
    title: string;
    text: string;
  }[];
  chatWelcome: string;
  chatPlaceholder: string;
  riskSafeExplanation: string;
  riskSafeAdvice: string;
  riskCautionExplanation: (risk: number) => string;
  riskCautionAdvice: string;
  riskHighExplanation: (risk: number) => string;
  riskHighAdvice: string;
  aiGeneralResponse: string;
  aiASResponse: string;
  aiManageResponse: string;
  aiResultResponse: (risk: number, level: string, advice: string) => string;
  toastCheckSuccess: string;
  toastShareSuccess: string;
  toastShareError: string;
}

export const translations: Record<Language, Translations> = {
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
    askAI: "Ask AI about this result",
    explanation: "Explanation",
    possibleGenotypes: "Possible Child Genotypes",
    practicalAdvice: "Practical Advice",
    riskMatrix: "Risk Matrix Summary",
    safe: "Safe",
    caution: "Caution",
    highRisk: "High Risk",
    learnMore: "Learn More",
    medicalDisclaimerTitle: "Medical Disclaimer",
    medicalDisclaimerText: "This is an educational tool only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a doctor or genetic counselor.",
    footerText: "\u00a9 2024 GenoMatch Africa. Supporting SCD awareness in Nigeria.",
    scdRiskTitle: "% SCD Risk for each child",
    scdRiskText: "Sickle Cell Disease is a genetic blood disorder...",
    learnMoreItems: [
      { title: "What is SCD?", text: "Sickle Cell Disease is a genetic blood disorder where red blood cells become C-shaped (sickle) and can get stuck in small vessels." },
      { title: "Genotype AA vs AS", text: "AA is the normal genotype. AS is the trait (carrier); AS individuals are healthy but can pass the 'S' gene to offspring." },
      { title: "Why test early?", text: "Knowing your genotype before choosing a partner helps in making informed decisions for future families." }
    ],
    chatWelcome: "Hello! I'm GenoBot. I can help explain your compatibility results or answer questions about Sickle Cell Disease. How can I help today?",
    chatPlaceholder: "Ask about your result...",
    riskSafeExplanation: "There is a 0% chance of your children having Sickle Cell Disease (SS or SC).",
    riskSafeAdvice: "You are compatible for marriage. Your children may carry the trait (AS or AC) but will not suffer from the disease.",
    riskCautionExplanation: (risk: number) => `There is a ${risk}% chance of your children having Sickle Cell Disease (SS or SC).`,
    riskCautionAdvice: "Strongly recommend genetic counseling. There is a significant risk that needs careful consideration.",
    riskHighExplanation: (risk: number) => `There is a ${risk}% chance of your children having Sickle Cell Disease (SS or SC).`,
    riskHighAdvice: "High risk detected. Consult a medical professional and genetic counselor before proceeding. Prenatal testing may be discussed.",
    aiGeneralResponse: "That's a great question. Sickle cell inheritance is based on the alleles passed from both parents. For more detailed medical advice, always consult a professional.",
    aiASResponse: "The 'AS' genotype means the person carries the sickle cell trait. They don't have the disease, but they can pass the 'S' gene to their children.",
    aiManageResponse: "Managing SCD involves regular checkups, staying hydrated, avoiding extreme temperatures, and sometimes medications like Hydroxyurea as prescribed by a hematologist.",
    aiResultResponse: (risk: number, level: string, advice: string) => `Based on your result, there is a ${risk}% chance of SCD. This is why ${level.toLowerCase()} was indicated. ${advice}`,
    toastCheckSuccess: "Compatibility checked!",
    toastShareSuccess: "Result ready to share!",
    toastShareError: "Failed to generate image",
  },
  yo: {
    title: "GenoMatch Africa",
    subtitle: "Idabobo Awon Idile Naijiria",
    checkCompatibility: "Yewo Ibamu",
    selectGenotypes: "Yan iru eje re lati ri ipele ewu nini awon omo pelu Arun Sẹẹli Sẹẹli.",
    yourGenotype: "Iru Eje Re",
    partnerGenotype: "Iru Eje Ololufe Re",
    checkButton: "Yewo Ibamu",
    results: "Esi",
    shareResult: "Pin Esi",
    askAI: "Beere lowo AI nipa esi yi",
    explanation: "Alaye",
    possibleGenotypes: "Iru Eje Omo Ti O Le Wa",
    practicalAdvice: "Imọran To Wulo",
    riskMatrix: "Akopọ Matrix Ewu",
    safe: "Ailewu",
    caution: "Išọra",
    highRisk: "Ewu Nla",
    learnMore: "Kọ ẹkọ siwaju",
    medicalDisclaimerTitle: "Alaye Iṣoogun",
    medicalDisclaimerText: "Eyi jẹ irinṣẹ eto-ẹkọ nikan. Kii ṣe aropo fun imọran iṣoogun ọjọgbọn, ayẹwo, tabi itọju. Nigbagbogbo kan si dokita tabi oludamọran jiini.",
    footerText: "\u00a9 2024 GenoMatch Africa. Atilẹyin fun imọ Sẹẹli Sẹẹli ni Naijiria.",
    scdRiskTitle: "% Ewu Sẹẹli Sẹẹli fun ọmọ kọọkan",
    scdRiskText: "Arun Sẹẹli Sẹẹli jẹ rudurudu ẹjẹ jiini...",
    learnMoreItems: [
      { title: "Kini SCD?", text: "Arun Sẹẹli Sẹẹli jẹ rudurudu ẹjẹ nibiti awọn sẹẹli ẹjẹ pupupa ti di apẹrẹ-C (sẹẹli) ti wọn le di sinu awọn ohun elo kekere." },
      { title: "Genotype AA vs AS", text: "AA jẹ genotype deede. AS jẹ ami (ti ngbe); Awọn eniyan AS ni ilera ṣugbọn wọn le kọja jiini 'S' si awọn ọmọ." },
      { title: "Kini idi ti o fi yẹ ki o ṣe idanwo ni kutukutu?", text: "Mímọ genotype rẹ ṣaaju yiyan alabaṣepọ ṣe iranlọwọ ni ṣiṣe awọn ipinnu alaye fun awọn idile iwaju." }
    ],
    chatWelcome: "Pẹlẹ o! Emi ni GenoBot. Mo le ṣe iranlọwọ lati ṣalaye awọn abajade rẹ tabi dahun awọn ibeere nipa arun Sickle Cell. Bawo ni mo ṣe le ṣe iranlọwọ loni?",
    chatPlaceholder: "Beere nipa abajade rẹ...",
    riskSafeExplanation: "Anfani 0% wa ti awọn ọmọ rẹ yoo ni Arun Sẹẹli Sẹẹli (SS tabi SC).",
    riskSafeAdvice: "O ni ibamu fun igbeyawo. Awọn ọmọ rẹ le gbe ami naa (AS tabi AC) ṣugbọn wọn kii yoo jiya lati arun na.",
    riskCautionExplanation: (risk: number) => `Anfani ${risk}% wa ti awọn ọmọ rẹ yoo ni Arun Sẹẹli Sẹẹli (SS tabi SC).`,
    riskCautionAdvice: "Ṣe iṣeduro imọran jiini ni agbara. Ewu nla wa ti o nilo akiyesi iṣọra.",
    riskHighExplanation: (risk: number) => `Anfani ${risk}% wa ti awọn ọmọ rẹ yoo ni Arun Sẹẹli Sẹẹli (SS tabi SC).`,
    riskHighAdvice: "Ewu nla ti a rii. Kan si alamọdaju iṣoogun ati oludamọran jiini ṣaaju ṣiṣe. Idanwo oyun le jẹ ijiroro.",
    aiGeneralResponse: "Ibeere nla niyẹn. Ajogunba sẹẹli sẹẹli da lori awọn alleles ti o kọja lati ọdọ awọn obi mejeeji. Fun imọran iṣoogun alaye diẹ sii, kan si alamọdaju nigbagbogbo.",
    aiASResponse: "Genotype 'AS' tumọ si pe eniyan n gbe ami sẹẹli sẹẹli naa. Wọn ko ni arun na, ṣugbọn wọn le kọja jiini 'S' si awọn ọmọ wọn.",
    aiManageResponse: "Ṣiṣakoṣo SCD jẹ ṣiṣe awọn ayẹwo deede, gbigbe omi pupọ, yago fun awọn iwọn otutu to gaju, ati nigba miiran awọn oogun bii Hydroxyurea gẹgẹbi dokita ti paṣẹ.",
    aiResultResponse: (risk: number, level: string, advice: string) => `Da lori abajade rẹ, anfani ${risk}% wa ti SCD. Eyi ni idi ti a fi tọka si ${level.toLowerCase()}. ${advice}`,
    toastCheckSuccess: "Ayẹwo ibamu ti pari!",
    toastShareSuccess: "Esi ti ṣetan lati pin!",
    toastShareError: "Ikuna lati ṣẹda aworan",
  },
  ha: {
    title: "GenoMatch Africa",
    subtitle: "Kare Iyalan Najeriya",
    checkCompatibility: "Duba Dacewa",
    selectGenotypes: "Zaɓi nau'in jinin ku don ganin matakin haɗarin samun yara masu ciwon Sickle Cell.",
    yourGenotype: "Nau'in Jinin Ku",
    partnerGenotype: "Nau'in Jinin Abokin Tarayya",
    checkButton: "Duba Dacewa",
    results: "Sakamako",
    shareResult: "Raba Sakamako",
    askAI: "Tambayi AI game da wannan sakamakon",
    explanation: "Bayani",
    possibleGenotypes: "Nau'in Jinin Yara Masu Yiwuwa",
    practicalAdvice: "Shawarwari Masu Amfani",
    riskMatrix: "Takaitaccen Matrix na Hadarin",
    safe: "Lafiya",
    caution: "Tsanaki",
    highRisk: "Babban Hadari",
    learnMore: "Kara Koyi",
    medicalDisclaimerTitle: "Bayanin Lafiya",
    medicalDisclaimerText: "Wannan kayan aikin ilimi ne kawai. Ba madadin shawarar likita, bincike, ko magani ba. Koyaushe tuntuɓi likita ko mai ba da shawara kan kwayoyin halitta.",
    footerText: "\u00a9 2024 GenoMatch Africa. Tallafawa wayar da kan Sickle Cell a Najeriya.",
    scdRiskTitle: "% Hadarin Sickle Cell ga kowane yaro",
    scdRiskText: "Ciwon Sickle Cell wani yanayin jini ne na gado...",
    learnMoreItems: [
      { title: "Menene SCD?", text: "Ciwon Sickle Cell wani yanayin jini ne inda ƙwayoyin jini suke zama kamar siffar-C kuma suna iya maƙale a cikin jijiyoyin jini." },
      { title: "Genotype AA vs AS", text: "AA shine genotype na yau da kullun. AS shine mai ɗauke da siffar; Mutanen AS suna da lafiya amma suna iya tura kwayar 'S' ga 'ya'yansu." },
      { title: "Me yasa za a yi gwaji da wuri?", text: "Sanin genotype ɗinka kafin zaɓar abokin tarayya yana taimakawa wajen yanke shawara mai kyau ga iyalai na gaba." }
    ],
    chatWelcome: "Sannu! Ni ne GenoBot. Zan iya taimaka maka bayyana sakamakonku ko amsa tambayoyi game da Sickle Cell. Ta yaya zan iya taimaka muku yau?",
    chatPlaceholder: "Tambayi game da sakamakonku...",
    riskSafeExplanation: "Akwai damar 0% na yaranku su sami Ciwon Sickle Cell (SS ko SC).",
    riskSafeAdvice: "Kuna dacewa da aure. Yaranku na iya ɗaukar siffar (AS ko AC) amma ba za su sha wahala daga cutar ba.",
    riskCautionExplanation: (risk: number) => `Akwai damar ${risk}% na yaranku su sami Ciwon Sickle Cell (SS ko SC).`,
    riskCautionAdvice: "Ana ba da shawarar neman shawarar likita da kwayoyin halitta. Akwai babban haɗari da ke buƙatar yin taka-tsantsan.",
    riskHighExplanation: (risk: number) => `Akwai damar ${risk}% na yaranku su sami Ciwon Sickle Cell (SS ko SC).`,
    riskHighAdvice: "An gano babban haɗari. Tuntuɓi ƙwararren likita da mai ba da shawara kan kwayoyin halitta kafin ci gaba. Ana iya tattauna gwajin kafin haihuwa.",
    aiGeneralResponse: "Wannan tambaya ce mai kyau. Gadon kwayar halitta ta dogara ne akan kwayoyin halittar da iyaye suka bayar. Don ƙarin cikakken shawarar likita, koyaushe tuntuɓi ƙwararru.",
    aiASResponse: "Genotype 'AS' yana nufin mutum yana ɗauke da siffar sickle cell. Ba su da cutar, amma za su iya tura kwayar 'S' ga 'ya'yansu.",
    aiManageResponse: "Gudanar da SCD ya haɗa da duba lafiya akai-akai, shan ruwa sosai, guje wa matsanancin yanayin zafi, da kuma wani lokacin magunguna kamar Hydroxyurea kamar yadda likita ya tsara.",
    aiResultResponse: (risk: number, level: string, advice: string) => `Dangane da sakamakonku, akwai damar ${risk}% na SCD. Wannan shine dalilin da ya sa aka nuna ${level.toLowerCase()}. ${advice}`,
    toastCheckSuccess: "An duba dacewa!",
    toastShareSuccess: "Sakamako ya shirya don raba!",
    toastShareError: "An kasa samar da hoto",
  },
  ig: {
    title: "GenoMatch Africa",
    subtitle: "Ichekwaba Ezinụlọ Nigeria",
    checkCompatibility: "Lee Ma Ọ Dabara",
    selectGenotypes: "Họrọ ụdị ọbara gị ka ị hụ ogo ihe egwu dị n'inwe ụmụ nwere Ọrịa Sickle Cell.",
    yourGenotype: "Ụdị Ọbara Gị",
    partnerGenotype: "Ụdị Ọbara Onye Ọlụ Gị",
    checkButton: "Lee Ma Ọ Dabara",
    results: "Ihe rụpụtara",
    shareResult: "Kesaa Ihe Rụpụtara",
    askAI: "Jụọ AI maka ihe rụpụtara a",
    explanation: "Nkọwa",
    possibleGenotypes: "Ụdị Ọbara Ụmụ Nwere Ike Inwe",
    practicalAdvice: "Ndụmọdụ Bara Uru",
    riskMatrix: "Nchịkọta Matrix Ihe Egwu",
    safe: "Nchekwa",
    caution: "Ịkpachara Anya",
    highRisk: "Ihe Egwu Dị Elu",
    learnMore: "Mụtakwuo Ihe",
    medicalDisclaimerTitle: "Nkwupụta Ahụike",
    medicalDisclaimerText: "Nke a bụ ngwa ọrụ mmụta naanị. Ọ bụghị nọchiri anya ndụmọdụ ahụike ọkachamara, nchoputa, ma ọ bụ ọgwụgwọ. Gakwuru dọkịta mgbe niile.",
    footerText: "\u00a9 2024 GenoMatch Africa. Na-akwado mmata Sickle Cell na Nigeria.",
    scdRiskTitle: "% Ihe egwu Sickle Cell maka nwa ọ bụla",
    scdRiskText: "Ọrịa Sickle Cell bụ ọrịa ọbara mkpụrụ ndụ ihe nketa...",
    learnMoreItems: [
      { title: "Gịnị bụ SCD?", text: "Ọrịa Sickle Cell bụ ọrịa ọbara mkpụrụ ndụ ihe nketa ebe mkpụrụ ndụ ọbara na-adị ka C (sickle) ma nwee ike ịrapara n'obere arịa ọbara." },
      { title: "Genotype AA vs AS", text: "AA bụ genotype nkịtị. AS bụ onye na-ebu ya; Ndị AS nwere ahụ ike mana ha nwere ike ịfefe mkpụrụ ndụ 'S' n'aka ụmụ ha." },
      { title: "Gịnị mere e ji nwalee n'oge?", text: "Ịmata genotype gị tupu ị họrọ onye ọlụ na-enyere aka n'ime mkpebi mara mma maka ezinụlọ n'ọdịnihu." }
    ],
    chatWelcome: "Ndewo! Abụ m GenoBot. Enwere m ike inyere gị aka ịkọwa nsonaazụ gị ma ọ bụ zaa ajụjụ gbasara Sickle Cell. Kedu otu m ga-esi nyere gị aka taa?",
    chatPlaceholder: "Jụọ maka nsonaazụ gị...",
    riskSafeExplanation: "Enwere 0% ohere na ụmụ gị ga-enwe Ọrịa Sickle Cell (SS ma ọ bụ SC).",
    riskSafeAdvice: "Ị dabara maka alụmdi na nwunye. Ụmụ gị nwere ike iburu mkpụrụ ndụ ahụ (AS ma ọ bụ AC) mana ha agaghị arịa ọrịa ahụ.",
    riskCautionExplanation: (risk: number) => `Enwere ${risk}% ohere na ụmụ gị ga-enwe Ọrịa Sickle Cell (SS ma ọ bụ SC).`,
    riskCautionAdvice: "Na-atụ aro ndụmọdụ gbasara mkpụrụ ndụ ihe nketa nke ọma. Enwere ihe egwu dị ukwuu nke chọrọ nlebara anya nke ọma.",
    riskHighExplanation: (risk: number) => `Enwere ${risk}% ohere na ụmụ gị ga-enwe Ọrịa Sickle Cell (SS ma ọ bụ SC).`,
    riskHighAdvice: "Achọpụtara ihe egwu dị elu. Gakwuru onye ọkachamara n'ahụike na onye ndụmọdụ gbasara mkpụrụ ndụ ihe nketa tupu ị gaba n'ihu. Enwere ike ikwurịta banyere nyocha tupu amụọ nwa.",
    aiGeneralResponse: "Nke ahụ bụ ajụjụ magburu onwe ya. Ihe nketa nke sickle cell dabeere na alleles sitere n'aka nne na nna abụọ. Maka ndụmọdụ ahụike zuru ezu, gakwuru onye ọkachamara mgbe niile.",
    aiASResponse: "Genotype 'AS' pụtara na onye ahụ nwere mkpụrụ ndụ sickle cell. Ha enweghị ọrịa ahụ, mana ha nwere ike ịfefe mkpụrụ ndụ 'S' n'aka ụmụ ha.",
    aiManageResponse: "Ijikwa SCD na-agụnye nlele ahụike mgbe niile, ịṅụ mmiri nke ọma, izere okpomọkụ dị oke egwu, na mgbe ụfọmụ ọgwụ ndị dị ka Hydroxyurea dị ka dọkịta nyere n'iwu.",
    aiResultResponse: (risk: number, level: string, advice: string) => `Dabere na nsonaazụ gị, enwere ${risk}% ohere nke SCD. Nke a bụ ya mere e ji gosi ${level.toLowerCase()}. ${advice}`,
    toastCheckSuccess: "Eleleela ndakọrịta!",
    toastShareSuccess: "Nsonaazụ dị njikere ịkesa!",
    toastShareError: "Aka nwee ike imepụta onyonyo",
  }
};
