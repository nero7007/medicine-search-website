// Medicine database
const medicinesDatabase = [
  {
    id: "1",
    name: "باراسيتامول",
    genericName: "Paracetamol",
    description:
      "مسكن للألم وخافض للحرارة، يعتبر من أكثر الأدوية أماناً واستخداماً لعلاج الألم الخفيف إلى المتوسط والحمى.",
    uses: [
      "تسكين الصداع والألم الخفيف إلى المتوسط",
      "خفض الحمى والسخونة",
      "تسكين آلام الأسنان",
      "تسكين آلام العضلات والمفاصل",
      "تخفيف أعراض البرد والإنفلونزا",
    ],
    sideEffects: {
      common: ["غثيان خفيف", "اضطراب في المعدة"],
      serious: ["تلف الكبد عند الإفراط في الاستخدام", "طفح جلدي شديد", "صعوبة في التنفس"],
    },
    dosage: "للبالغين: 500-1000 مجم كل 4-6 ساعات، بحد أقصى 4000 مجم يومياً",
    prescriptionRequired: false,
    symptoms: ["صداع", "حمى", "سخونة", "ألم أسنان", "ألم عضلات", "برد", "إنفلونزا"],
  },
  {
    id: "2",
    name: "إيبوبروفين",
    genericName: "Ibuprofen",
    description: "مضاد للالتهاب غير ستيرويدي، يعمل كمسكن للألم وخافض للحرارة ومضاد للالتهاب.",
    uses: [
      "تسكين الألم المتوسط إلى الشديد",
      "تقليل الالتهاب والتورم",
      "خفض الحمى",
      "علاج آلام المفاصل والروماتيزم",
      "تسكين آلام الدورة الشهرية",
    ],
    sideEffects: {
      common: ["اضطراب المعدة", "غثيان", "دوخة", "صداع خفيف"],
      serious: ["قرحة المعدة", "نزيف معدي", "مشاكل في الكلى", "ارتفاع ضغط الدم"],
    },
    dosage: "للبالغين: 200-400 مجم كل 4-6 ساعات، بحد أقصى 1200 مجم يومياً",
    prescriptionRequired: false,
    symptoms: ["ألم شديد", "التهاب", "تورم", "آلام مفاصل", "روماتيزم", "آلام دورة شهرية"],
  },
  {
    id: "3",
    name: "لوراتادين",
    genericName: "Loratadine",
    description: "مضاد للهيستامين من الجيل الثاني، يستخدم لعلاج أعراض الحساسية دون التسبب في النعاس.",
    uses: [
      "علاج حساسية الأنف الموسمية",
      "تخفيف أعراض الحساسية الجلدية",
      "علاج العطس وسيلان الأنف",
      "تقليل حكة العينين والأنف",
      "علاج الشرى (الأرتيكاريا)",
    ],
    sideEffects: {
      common: ["جفاف الفم", "صداع خفيف", "تعب"],
      serious: ["خفقان القلب", "دوخة شديدة", "طفح جلدي شديد"],
    },
    dosage: "للبالغين: 10 مجم مرة واحدة يومياً",
    prescriptionRequired: false,
    symptoms: ["حساسية", "عطس", "سيلان أنف", "حكة عينين", "شرى", "حساسية جلدية"],
  },
  {
    id: "4",
    name: "أوميبرازول",
    genericName: "Omeprazole",
    description: "مثبط مضخة البروتون، يقلل من إنتاج حمض المعدة ويستخدم لعلاج مشاكل الجهاز الهضمي.",
    uses: [
      "علاج قرحة المعدة والاثني عشر",
      "علاج ارتجاع المريء",
      "تقليل حموضة المعدة",
      "علاج التهاب المعدة",
      "الوقاية من قرح المعدة",
    ],
    sideEffects: {
      common: ["صداع", "إسهال", "غثيان", "ألم بطن"],
      serious: ["نقص فيتامين B12", "كسور العظام", "التهاب الكلى"],
    },
    dosage: "للبالغين: 20-40 مجم مرة واحدة يومياً قبل الإفطار",
    prescriptionRequired: true,
    symptoms: ["حموضة", "ألم معدة", "حرقة معدة", "ارتجاع مريء", "قرحة معدة"],
  },
  {
    id: "5",
    name: "أموكسيسيلين",
    genericName: "Amoxicillin",
    description: "مضاد حيوي من عائلة البنسلين، يستخدم لعلاج العدوى البكتيرية المختلفة.",
    uses: [
      "علاج التهاب الحلق البكتيري",
      "علاج التهاب الأذن الوسطى",
      "علاج التهاب الجيوب الأنفية",
      "علاج التهاب المسالك البولية",
      "علاج التهاب الرئة البكتيري",
    ],
    sideEffects: {
      common: ["إسهال", "غثيان", "طفح جلدي خفيف"],
      serious: ["حساسية شديدة", "التهاب القولون", "صعوبة في التنفس"],
    },
    dosage: "للبالغين: 250-500 مجم كل 8 ساعات لمدة 7-10 أيام",
    prescriptionRequired: true,
    symptoms: ["التهاب حلق", "التهاب أذن", "التهاب جيوب أنفية", "التهاب مسالك بولية", "التهاب رئة"],
  },
  {
    id: "6",
    name: "ديكستروميثورفان",
    genericName: "Dextromethorphan",
    description: "مثبط للسعال، يعمل على مركز السعال في الدماغ لتقليل السعال الجاف.",
    uses: ["علاج السعال الجاف", "تهدئة السعال الليلي", "علاج السعال المصاحب للبرد", "تخفيف تهيج الحلق"],
    sideEffects: {
      common: ["نعاس خفيف", "دوخة", "غثيان"],
      serious: ["هلوسة عند الجرعات العالية", "صعوبة في التنفس", "تشنجات"],
    },
    dosage: "للبالغين: 15-30 مجم كل 4 ساعات، بحد أقصى 120 مجم يومياً",
    prescriptionRequired: false,
    symptoms: ["سعال", "سعال جاف", "تهيج حلق", "كحة"],
  },
]

// Search function
function searchMedicines(symptoms) {
  const searchTerms = symptoms.toLowerCase().split(/\s+/)

  return medicinesDatabase
    .filter((medicine) => {
      return searchTerms.some((term) =>
        medicine.symptoms.some((symptom) => symptom.includes(term) || term.includes(symptom)),
      )
    })
    .sort((a, b) => {
      // Sort by relevance - medicines that match more symptoms come first
      const aMatches = searchTerms.filter((term) =>
        a.symptoms.some((symptom) => symptom.includes(term) || term.includes(symptom)),
      ).length
      const bMatches = searchTerms.filter((term) =>
        b.symptoms.some((symptom) => symptom.includes(term) || term.includes(symptom)),
      ).length
      return bMatches - aMatches
    })
}
