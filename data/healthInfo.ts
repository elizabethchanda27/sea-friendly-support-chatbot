export interface HealthInfo {
  id: string;
  testName: string;
  description: string;
  whyImportant: string;
  seaCommon: string;
  culturalMetaphors: Record<string, string>;
  category: string;
  keywords: string[]; // Keywords to help with search
}

export const healthInfo: HealthInfo[] = [
  {
    id: 'blood-pressure',
    testName: 'Blood Pressure',
    category: 'cardiovascular',
    keywords: ['blood pressure', 'bp', 'hypertension', 'high blood pressure', 'pressure', 'heart pressure', 'systolic', 'diastolic', 'huyết áp', 'ความดัน', 'tekanan darah', 'presyon', 'សម្ពាធ'],
    description: 'Blood pressure measures how hard your heart works to pump blood through your body. It has two numbers: systolic (top number) when your heart beats, and diastolic (bottom number) when your heart rests between beats.',
    whyImportant: 'High blood pressure can damage your heart, brain, and kidneys over time. Many Southeast Asian patients develop high blood pressure, especially as they age.',
    seaCommon: 'Yes, high blood pressure is common in Southeast Asian communities, often related to diet, stress, and genetic factors.',
    culturalMetaphors: {
      en: 'Blood pressure is like checking how hard your heart works, similar to checking the balance of your body\'s energy in traditional healing.',
      hmn: 'Blood pressure yog xav paub hais tias koj lub plawv ua haujlwm heev npaum li cas, zoo li ntsuas ntshiab hauv kev kho ua ntej.',
      vi: 'Huyết áp giống như kiểm tra xem trái tim bạn làm việc như thế nào, tương tự như kiểm tra sự cân bằng năng lượng của cơ thể trong y học cổ truyền.',
      th: 'ความดันโลหิตเปรียบเหมือนการตรวจสอบว่หัวใจของคุณทำงานหนักแค่ไหน คล้ายกับการตรวจสอบสมดุลของพลังงานในร่างกายในการรักษาแบบดั้งเดิม',
      id: 'Tekanan darah seperti memeriksa seberapa keras jantung Anda bekerja, mirip dengan memeriksa keseimbangan energi tubuh dalam pengobatan tradisional.',
      ms: 'Tekanan darah seperti memeriksa betapa keras jantung anda bekerja, sama seperti memeriksa keseimbangan tenaga badan dalam penyembuhan tradisional.',
      tl: 'Ang presyon ng dugo ay parang pagsuri kung gaano kahirap gumana ang iyong puso, katulad ng pagsuri sa balanse ng enerhiya ng katawan sa tradisyonal na pagpapagaling.',
      km: 'សម្ពាធឈាមគឺដូចជាការពិនិត្យមើលការធ្វើការរបស់បេះដូង ស្រដៀងនឹងការពិនិត្យលំនឹងថាមពលនៃរាងកាយក្នុងការព្យាបាលប្រពៃណី។',
      lo: 'ຄວາມດັນເລືອດເປັນຄືກັບການກວດສອບວ່າຫົວໃຈຂອງທ່ານເຮັດວຽກຫຼາຍປານໃດ ຄ້າຍກັບການກວດສອບຄວາມສົມດູນຂອງພະລັງງານໃນຮ່າງກາຍໃນການປິ່ນປົວແບບດັ້ງເດີມ.',
      my: 'သွေးပေါင်ချိန်သည် သင်၏ နှလုံး မည်မျှ အားထုတ်နေရသည်ကို စစ်ဆေးခြင်းနှင့် ဆင်တူပြီး ရိုးရာ ကုသမှုတွင် ခန္ဓာကိုယ်၏ စွမ်းအင်ဟန်ချက်ကို စစ်ဆေးခြင်းနှင့် ဆင်တူသည်။',
    },
  },
  {
    id: 'blood-sugar',
    testName: 'Blood Sugar (Glucose)',
    category: 'metabolic',
    keywords: ['blood sugar', 'glucose', 'sugar', 'diabetes', 'blood glucose', 'đường huyết', 'น้ำตาล', 'gula darah', 'asukal', 'ជាតិស្ករ'],
    description: 'Blood sugar measures the amount of glucose (sugar) in your blood. Glucose comes from the food you eat and is your body\'s main source of energy.',
    whyImportant: 'High blood sugar can lead to diabetes, which affects many organs including your eyes, kidneys, and nerves. Uncontrolled diabetes can cause serious health problems.',
    seaCommon: 'Yes, Type 2 diabetes is very common in Southeast Asian populations. It often appears at lower body weights compared to other ethnic groups.',
    culturalMetaphors: {
      en: 'Blood sugar is like the fuel for your body\'s energy. In traditional medicine, it\'s important to keep the body\'s "sweetness" in balance - not too much, not too little.',
      hmn: 'Blood sugar yog lub zog rau koj lub cev. Hauv kev kho ua ntej, nws yog qhov tseem ceeb kom muaj "qab zib" rau lub cev kom tsis dhau, tsis txaus.',
      vi: 'Đường huyết giống như nhiên liệu cho năng lượng cơ thể. Trong y học cổ truyền, điều quan trọng là giữ "độ ngọt" của cơ thể ở mức cân bằng - không quá nhiều, không quá ít.',
      th: 'น้ำตาลในเลือดเหมือนเชื้อเพลิงสำหรับพลังงานในร่างกาย ในการแพทย์แผนโบราณ สิ่งสำคัญคือต้องรักษา "ความหวาน" ของร่างกายให้สมดุล - ไม่มากเกินไป ไม่น้อยเกินไป',
      id: 'Gula darah seperti bahan bakar untuk energi tubuh Anda. Dalam pengobatan tradisional, penting untuk menjaga "kemanisan" tubuh tetap seimbang - tidak terlalu banyak, tidak terlalu sedikit.',
      ms: 'Gula dalam darah seperti bahan api untuk tenaga badan anda. Dalam penyembuhan tradisional, penting untuk mengekalkan "kemanisan" badan seimbang - tidak terlalu banyak, tidak terlalu sedikit.',
      tl: 'Ang asukal sa dugo ay parang panggatong para sa enerhiya ng katawan. Sa tradisyonal na gamot, mahalaga na panatilihin ang balanse ng "tamis" ng katawan - hindi masyadong marami, hindi masyadong kaunti.',
      km: 'ជាតិស្ករក្នុងឈាមគឺដូចជាឥន្ធនៈសម្រាប់ថាមពលនៃរាងកាយ។ ក្នុងឱសថប្រពៃណី វាសំខាន់ក្នុងការរក្សាការ "ផ្អែម" នៃរាងកាយស្ថិតក្នុងលំនឹង - មិនច្រើនពេក មិនតិចពេក។',
      lo: 'ນ້ຳຕານໃນເລືອດເປັນຄືກັບເຊື້ອແຟງສຳລັບພະລັງງານໃນຮ່າງກາຍ. ໃນການປິ່ນປົວແບບດັ້ງເດີມ, ສິ່ງສຳຄັນຄືການຮັກສາ "ຄວາມຫວານ" ຂອງຮ່າງກາຍໃຫ້ສົມດູນ - ບໍ່ຫຼາຍເກີນໄປ, ບໍ່ໜ້ອຍເກີນໄປ.',
      my: 'သွေးတွင်းသကြားဓာတ်သည် ခန္ဓာကိုယ်၏ စွမ်းအင်အတွက် လောင်စာနှင့် တူသည်။ ရိုးရာ ကုသမှုတွင် ခန္ဓာကိုယ်၏ "ချိုမြိန်မှု" ကို ဟန်ချက်ညီအောင် ထိန်းသိမ်းရန် အရေးကြီးသည် - အလွန်အကျွံ မဟုတ်၊ အလွန်နည်း မဟုတ်။',
    },
  },
  {
    id: 'cholesterol',
    testName: 'Cholesterol',
    category: 'cardiovascular',
    keywords: ['cholesterol', 'ldl', 'hdl', 'lipids', 'lipid panel', 'cholesterol levels', 'mỡ máu', 'คอเลสเตอรอล', 'kolesterol', 'កូឡេស្តេរ៉ុល'],
    description: 'Cholesterol is a waxy substance in your blood. Your body needs some cholesterol to build healthy cells, but too much can build up in your arteries and cause heart disease.',
    whyImportant: 'High cholesterol increases your risk of heart disease and stroke. It\'s especially important to monitor if you have a family history of heart problems.',
    seaCommon: 'Yes, cholesterol issues are becoming more common in Southeast Asian populations as dietary habits change with modernization.',
    culturalMetaphors: {
      en: 'Think of cholesterol like the oil in your body\'s cooking pot. You need some oil, but too much can clog things up. In traditional thinking, keeping things flowing smoothly is key to health.',
      hmn: 'Xav txog cholesterol zoo li roj nyob hauv lub pob kws. Koj yuav tsum muaj qee roj, tab sis dhau li muaj ntau roj yuav tsis tuaj yeem tawm. Hauv kev xav ua ntej, coj mus raws li zoo yog qhov tseem ceeb rau kev noj qab haus huv.',
      vi: 'Hãy nghĩ về cholesterol như dầu trong nồi nấu ăn của cơ thể. Bạn cần một chút dầu, nhưng quá nhiều có thể làm tắc nghẽn. Trong suy nghĩ truyền thống, giữ cho mọi thứ lưu thông trơn tru là chìa khóa của sức khỏe.',
      th: 'คิดถึงคอเลสเตอรอลเหมือนน้ำมันในหม้อปรุงอาหารของร่างกาย คุณต้องการน้ำมันบ้าง แต่มากเกินไปอาจทำให้อุดตัน ในการคิดแบบดั้งเดิม การรักษาสิ่งต่าง ๆ ให้ไหลลื่นเป็นกุญแจสำคัญของสุขภาพ',
      id: 'Pikirkan kolesterol seperti minyak dalam panci masak tubuh Anda. Anda membutuhkan sedikit minyak, tetapi terlalu banyak dapat menyumbat. Dalam pemikiran tradisional, menjaga segala sesuatunya mengalir lancar adalah kunci kesehatan.',
      ms: 'Fikirkan kolesterol seperti minyak dalam periuk masak badan anda. Anda perlukan sedikit minyak, tetapi terlalu banyak boleh menyumbat. Dalam pemikiran tradisional, mengekalkan aliran lancar adalah kunci kesihatan.',
      tl: 'Isipin ang kolesterol na parang mantika sa kawali ng katawan. Kailangan mo ng kaunting mantika, ngunit masyadong marami ay maaaring magbara. Sa tradisyonal na pag-iisip, ang pagpapanatili ng maayos na daloy ay susi sa kalusugan.',
      km: 'គិតពីកូឡេស្តេរ៉ុលដូចជាប្រេងក្នុងឆ្នាំងចម្អិនអាហារនៃរាងកាយ។ អ្នកត្រូវការប្រេងបន្តិចបន្តួច ប៉ុន្តែច្រើនពេកអាចបង្កឲ្យមានការបិទបាំង។ ក្នុងការគិតប្រពៃណី ការរក្សាឲ្យអ្វីៗហូរបានដោយរលូនគឺជាសោរសំខាន់នៃសុខភាព។',
      lo: 'ຄິດກ່ຽວກັບຄໍເລສເຕີຣໍນຄືກັບນ້ຳມັນໃນໝໍ້ແຕ່ງກິນຂອງຮ່າງກາຍ. ທ່ານຕ້ອງການນ້ຳມັນໜ້ອຍໜຶ່ງ, ແຕ່ຫຼາຍເກີນໄປອາດຈະອຸດຕັນ. ໃນການຄິດແບບດັ້ງເດີມ, ການຮັກສາສິ່ງຕ່າງໆໃຫ້ໄຫຼລື່ນເປັນກຸນແຈສຳລັບສຸຂະພາບ.',
      my: 'ကိုလက်စထရောကို ခန္ဓာကိုယ်၏ ချက်ပြုတ်သော အိုးအတွင်းရှိ ဆီကဲ့သို့ တွေးကြည့်ပါ။ ဆီ အနည်းငယ် လိုအပ်သော်လည်း အလွန်အကျွံသည် ပိတ်ဆို့နိုင်သည်။ ရိုးရာ အတွေးအခေါ်တွင် အရာများ ချောမွေ့စွာ စီးဆင်းအောင် ထိန်းသိမ်းခြင်းသည် ကျန်းမာရေး၏ အဓိက ဖြစ်သည်။',
    },
  },
  {
    id: 'hemoglobin',
    testName: 'Hemoglobin',
    category: 'blood',
    keywords: ['hemoglobin', 'hgb', 'hb', 'anemia', 'anaemia', 'low blood', 'iron', 'hemoglobin levels', 'huyết sắc tố', 'เฮโมโกลบิน', 'hemoglobin', 'ហេម៉ូហ្គ្លូប៊ីន'],
    description: 'Hemoglobin is a protein in your red blood cells that carries oxygen from your lungs to the rest of your body. It also gives blood its red color.',
    whyImportant: 'Low hemoglobin (anemia) can make you feel tired, weak, and dizzy. It means your body isn\'t getting enough oxygen.',
    seaCommon: 'Yes, anemia is quite common in Southeast Asian populations, often related to nutritional deficiencies, especially iron deficiency. Thalassemia (a genetic blood disorder) is also more common in SEA communities.',
    culturalMetaphors: {
      en: 'Hemoglobin is like the delivery workers that carry oxygen (life energy) to every part of your body. When there aren\'t enough workers, your body feels weak and tired.',
      hmn: 'Hemoglobin yog cov neeg muab cawm uas coj oxygen (zog txawj) mus rau txhua qhov ntawm koj lub cev. Thaum tsis muaj neeg muab cawm txaus, koj lub cev yuav mob thiab poob zog.',
      vi: 'Hemoglobin giống như những người giao hàng mang oxy (năng lượng sống) đến mọi phần của cơ thể. Khi không có đủ người giao hàng, cơ thể bạn sẽ cảm thấy yếu và mệt mỏi.',
      th: 'ฮีโมโกลบินเหมือนคนส่งของที่นำออกซิเจน (พลังงานชีวิต) ไปยังทุกส่วนของร่างกาย เมื่อไม่มีคนส่งของเพียงพอ ร่างกายของคุณจะรู้สึกอ่อนแอและเหนื่อย',
      id: 'Hemoglobin seperti pekerja pengiriman yang membawa oksigen (energi kehidupan) ke setiap bagian tubuh Anda. Ketika tidak ada cukup pekerja, tubuh Anda akan merasa lemah dan lelah.',
      ms: 'Hemoglobin seperti pekerja penghantaran yang membawa oksigen (tenaga kehidupan) ke setiap bahagian badan anda. Apabila tidak ada cukup pekerja, badan anda akan berasa lemah dan letih.',
      tl: 'Ang hemoglobin ay parang mga tagahatid na nagdadala ng oksiheno (enerhiya ng buhay) sa bawat bahagi ng katawan. Kapag walang sapat na tagahatid, ang katawan ay makakaramdam ng kahinaan at pagod.',
      km: 'ហេម៉ូហ្គ្លូប៊ីនគឺដូចជាអ្នកដឹកជញ្ជូនដែលដឹកអុកស៊ីសែន (ថាមពលជីវិត) ទៅកាន់រាល់ផ្នែកនៃរាងកាយ។ នៅពេលគ្មានអ្នកដឹកជញ្ជូនគ្រប់គ្រាន់ រាងកាយនឹងមានអារម្មណ៍ទន់ខ្សោយ និងនឿយហត់។',
      lo: 'ເຮໂມໂກລິນເປັນຄືກັບພະນັກງານຈັດສົ່ງທີ່ພາເອກຊິເຈນ (ພະລັງງານຊີວິດ) ໄປທຸກສ່ວນຂອງຮ່າງກາຍ. ເມື່ອບໍ່ມີພະນັກງານພຽງພໍ, ຮ່າງກາຍຂອງທ່ານຈະຮູ້ສຶກອ່ອນແອແລະເມື່ອຍ.',
      my: 'ဟီမိုဂလိုဘင် သည် အောက်ဆီဂျင် (ဘဝစွမ်းအင်) ကို ခန္ဓာကိုယ်၏ အစိတ်အပိုင်း အားလုံးသို့ ပို့ဆောင်သော ပို့ဆောင်သူများနှင့် တူသည်။ လုံလောက်သော ပို့ဆောင်သူများ မရှိသောအခါ ခန္ဓာကိုယ်သည် အားနည်းပြီး ပင်ပန်းနေသည်ဟု ခံစားရသည်။',
    },
  },
];

export function searchHealthInfo(query: string): HealthInfo[] {
  const lowerQuery = query.toLowerCase().trim();
  
  // Check for common question patterns and remove them, but keep important medical terms
  const questionWords = ['what', 'is', 'tell', 'me', 'about', 'explain', 'mean', 'does', 'the', 'how', 'why', 'can', 'you', 'help', 'with', 'my', 'test', 'results', 'result', 'show', 'give', 'information'];
  const importantWords = ['blood', 'pressure', 'sugar', 'glucose', 'cholesterol', 'hemoglobin', 'anemia', 'diabetes', 'bp', 'ldl', 'hdl'];
  const queryWords = lowerQuery.split(/\s+/).filter(word => {
    const isQuestionWord = questionWords.includes(word);
    const isImportant = importantWords.includes(word);
    return (!isQuestionWord || isImportant) && word.length > 1;
  });
  const cleanedQuery = queryWords.join(' ') || lowerQuery;
  
  // Score-based matching
  const scored = healthInfo.map(info => {
    let score = 0;
    const lowerTestName = info.testName.toLowerCase();
    const lowerDescription = info.description.toLowerCase();
    const lowerCategory = info.category.toLowerCase();
    
    // Exact match in test name (highest priority)
    if (lowerTestName === cleanedQuery || lowerTestName.includes(cleanedQuery)) {
      score += 100;
    }
    
    // Keyword matching - improved
    if (info.keywords) {
      for (const keyword of info.keywords) {
        const lowerKeyword = keyword.toLowerCase();
        // Exact keyword match (highest priority)
        if (cleanedQuery === lowerKeyword || lowerQuery.includes(lowerKeyword)) {
          score += 80;
        }
        // Partial keyword match
        if (cleanedQuery.includes(lowerKeyword) || lowerKeyword.includes(cleanedQuery)) {
          score += 50;
        }
        // Check if any query word matches a keyword (word-by-word)
        for (const word of queryWords) {
          if (word.length > 2) {
            if (lowerKeyword.includes(word) || word.includes(lowerKeyword)) {
              score += 30;
            }
            // Fuzzy match for common misspellings
            if (word.length > 3 && (lowerKeyword.startsWith(word) || word.startsWith(lowerKeyword.substring(0, 3)))) {
              score += 15;
            }
          }
        }
      }
    }
    
    // Partial match in test name
    if (lowerTestName.includes(cleanedQuery) || cleanedQuery.includes(lowerTestName)) {
      score += 40;
    }
    
    // Match individual words from query in test name
    for (const word of queryWords) {
      if (lowerTestName.includes(word) || lowerDescription.includes(word)) {
        score += 20;
      }
    }
    
    // Category match
    if (lowerCategory.includes(cleanedQuery) || cleanedQuery.includes(lowerCategory)) {
      score += 15;
    }
    
    // Description match (lower priority)
    if (lowerDescription.includes(cleanedQuery)) {
      score += 10;
    }
    
    return { info, score };
  });
  
  // Filter out zero scores and sort by score
  const filtered = scored.filter(item => item.score > 0).sort((a, b) => b.score - a.score);
  
  // Return top matches (lowered threshold to 15 for better matching)
  // If we have a high score match, only return that one
  if (filtered.length > 0 && filtered[0].score >= 50) {
    return [filtered[0].info];
  }
  
  return filtered.filter(item => item.score >= 15).map(item => item.info);
}
