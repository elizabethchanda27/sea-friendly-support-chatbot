import { getTranslation } from './languages';

export interface KnowledgeItem {
  id: string;
  category: string;
  keywords: string[];
  title: string;
  content: Record<string, string>; // Language-specific content
  relatedTopics?: string[];
}

export const knowledgeBase: KnowledgeItem[] = [
  // Financial & Insurance
  {
    id: 'insurance-medicaid',
    category: 'financial',
    keywords: ['medicaid', 'government insurance', 'free insurance', 'low income insurance', 'state insurance', 'public insurance'],
    title: 'Medicaid Insurance',
    content: {
      en: 'Medicaid is a government health insurance program for people with low income:\n\n• **Who qualifies**: People with low income, families with children, pregnant women, elderly, and people with disabilities\n• **Cost**: Usually free or very low cost\n• **Coverage**: Doctor visits, hospital stays, prescriptions, preventive care\n• **How to apply**: Contact your state Medicaid office, apply online, or get help from a community health center\n• **For SEA communities**: Many community organizations can help you apply in your language\n\nWould you like help finding a community organization that can assist with your application?',
      vi: 'Medicaid là chương trình bảo hiểm y tế của chính phủ cho người có thu nhập thấp:\n\n• **Ai đủ điều kiện**: Người có thu nhập thấp, gia đình có con, phụ nữ mang thai, người cao tuổi, và người khuyết tật\n• **Chi phí**: Thường miễn phí hoặc chi phí rất thấp\n• **Bảo hiểm**: Khám bác sĩ, nằm viện, đơn thuốc, chăm sóc phòng ngừa\n• **Cách đăng ký**: Liên hệ văn phòng Medicaid của tiểu bang, đăng ký trực tuyến, hoặc nhận trợ giúp từ trung tâm y tế cộng đồng\n• **Cho cộng đồng Đông Nam Á**: Nhiều tổ chức cộng đồng có thể giúp bạn đăng ký bằng ngôn ngữ của bạn\n\nBạn có muốn được giúp tìm tổ chức cộng đồng có thể hỗ trợ đơn đăng ký của bạn không?',
      th: 'Medicaid เป็นโปรแกรมประกันสุขภาพของรัฐบาลสำหรับผู้ที่มีรายได้ต่ำ:\n\n• **ใครมีสิทธิ์**: ผู้ที่มีรายได้ต่ำ ครอบครัวที่มีบุตร สตรีมีครรภ์ ผู้สูงอายุ และผู้พิการ\n• **ค่าใช้จ่าย**: มักจะฟรีหรือมีค่าใช้จ่ายต่ำมาก\n• **ความคุ้มครอง**: การไปพบแพทย์ การเข้าพักในโรงพยาบาล ใบสั่งยา การดูแลป้องกัน\n• **วิธีสมัคร**: ติดต่อสำนักงาน Medicaid ของรัฐ สมัครออนไลน์ หรือรับความช่วยเหลือจากศูนย์สุขภาพชุมชน\n• **สำหรับชุมชนเอเชียตะวันออกเฉียงใต้**: องค์กรชุมชนหลายแห่งสามารถช่วยคุณสมัครในภาษาของคุณได้\n\nคุณต้องการความช่วยเหลือในการหาองค์กรชุมชนที่สามารถช่วยเหลือการสมัครของคุณหรือไม่?',
      hmn: 'Medicaid yog ib qho government health insurance program rau neeg uas muaj qhov nyiaj tsawg:\n\n• **Leej twg qualify**: Neeg uas muaj qhov nyiaj tsawg, tsev neeg uas muaj menyuam, poj niam uas muaj menyuam, neeg qhov loj, thiab neeg uas muaj kev tsis txawj\n• **Cost**: Feem ntau dawb lossis muaj cost tsawg heev\n• **Coverage**: Pom kws kho mob, nyob rau hauv hospital, prescriptions, preventive care\n• **Txheej txheem apply**: Hu rau koj lub state Medicaid office, apply online, lossis txais kev pab los ntawm community health center\n• **Rau SEA communities**: Ntau cov community organizations tuaj yeem pab koj apply nyob rau hauv koj lus\n\nKoj xav tau kev pab nrhiav community organization uas tuaj yeem pab koj cov application?',
    },
  },
  {
    id: 'insurance-medicare',
    category: 'financial',
    keywords: ['medicare', 'senior insurance', 'elderly insurance', '65 and older', 'retirement insurance'],
    title: 'Medicare Insurance',
    content: {
      en: 'Medicare is health insurance for people 65 and older, and some younger people with disabilities:\n\n• **Part A**: Hospital insurance (usually free)\n• **Part B**: Medical insurance (doctor visits, outpatient care) - has a monthly premium\n• **Part D**: Prescription drug coverage\n• **Medicare Advantage**: Alternative plans that combine Parts A, B, and D\n• **Cost**: Part A is usually free if you worked and paid taxes. Part B has a monthly cost\n• **Enrollment**: You can enroll when you turn 65, or during special enrollment periods\n\nFor SEA seniors, many community organizations offer free help understanding and enrolling in Medicare.',
      vi: 'Medicare là bảo hiểm y tế cho người từ 65 tuổi trở lên, và một số người trẻ hơn bị khuyết tật:\n\n• **Phần A**: Bảo hiểm bệnh viện (thường miễn phí)\n• **Phần B**: Bảo hiểm y tế (khám bác sĩ, chăm sóc ngoại trú) - có phí hàng tháng\n• **Phần D**: Bảo hiểm thuốc kê đơn\n• **Medicare Advantage**: Các kế hoạch thay thế kết hợp Phần A, B và D\n• **Chi phí**: Phần A thường miễn phí nếu bạn đã làm việc và đóng thuế. Phần B có chi phí hàng tháng\n• **Đăng ký**: Bạn có thể đăng ký khi bạn 65 tuổi, hoặc trong các kỳ đăng ký đặc biệt\n\nĐối với người cao tuổi Đông Nam Á, nhiều tổ chức cộng đồng cung cấp trợ giúp miễn phí để hiểu và đăng ký Medicare.',
      th: 'Medicare เป็นประกันสุขภาพสำหรับผู้ที่มีอายุ 65 ปีขึ้นไป และผู้ที่มีอายุน้อยกว่าบางคนที่มีความพิการ:\n\n• **ส่วน A**: ประกันโรงพยาบาล (มักจะฟรี)\n• **ส่วน B**: ประกันสุขภาพ (การไปพบแพทย์ การดูแลผู้ป่วยนอก) - มีเบี้ยประกันรายเดือน\n• **ส่วน D**: ความคุ้มครองยาตามใบสั่งแพทย์\n• **Medicare Advantage**: แผนทางเลือกที่รวมส่วน A, B และ D\n• **ค่าใช้จ่าย**: ส่วน A มักจะฟรีหากคุณทำงานและจ่ายภาษี ส่วน B มีค่าใช้จ่ายรายเดือน\n• **การลงทะเบียน**: คุณสามารถลงทะเบียนเมื่อคุณอายุ 65 ปี หรือในช่วงการลงทะเบียนพิเศษ\n\nสำหรับผู้สูงอายุในเอเชียตะวันออกเฉียงใต้ องค์กรชุมชนหลายแห่งให้ความช่วยเหลือฟรีในการทำความเข้าใจและลงทะเบียน Medicare',
      hmn: 'Medicare yog health insurance rau neeg 65 thiab loj dua, thiab qee neeg yau dua uas muaj kev tsis txawj:\n\n• **Part A**: Hospital insurance (feem ntau dawb)\n• **Part B**: Medical insurance (pom kws kho mob, outpatient care) - muaj monthly premium\n• **Part D**: Prescription drug coverage\n• **Medicare Advantage**: Alternative plans uas combine Parts A, B, thiab D\n• **Cost**: Part A feem ntau dawb yog koj ua haujlwm thiab them taxes. Part B muaj monthly cost\n• **Enrollment**: Koj tuaj yeem enroll thaum koj turn 65, lossis nyob rau hauv special enrollment periods\n\nRau SEA seniors, ntau cov community organizations muab kev pab dawb nkag siab thiab enroll nyob rau hauv Medicare.',
    },
  },
  {
    id: 'financial-assistance',
    category: 'financial',
    keywords: ['financial help', 'can\'t afford', 'payment plan', 'financial assistance', 'help with bills', 'medical bills', 'hospital bill', 'can\'t pay', 'affordable care', 'sliding scale'],
    title: 'Financial Assistance for Medical Care',
    content: {
      en: 'There are many ways to get help with medical costs:\n\n• **Hospital Financial Assistance**: Most hospitals have programs to help people who can\'t afford care. Ask about "charity care" or "financial assistance"\n• **Payment Plans**: You can often set up monthly payment plans instead of paying all at once\n• **Community Health Centers**: Offer care on a sliding scale based on income - you pay what you can afford\n• **Prescription Assistance**: Many drug companies offer free or low-cost medications\n• **State Programs**: Each state has programs to help with medical costs\n• **For SEA Communities**: Many community organizations can help you apply for these programs in your language\n\nDon\'t be afraid to ask for help - it\'s your right to get affordable healthcare!',
      vi: 'Có nhiều cách để được giúp đỡ với chi phí y tế:\n\n• **Hỗ trợ Tài chính Bệnh viện**: Hầu hết các bệnh viện có chương trình giúp người không đủ khả năng chi trả. Hỏi về "chăm sóc từ thiện" hoặc "hỗ trợ tài chính"\n• **Kế hoạch Thanh toán**: Bạn thường có thể thiết lập kế hoạch thanh toán hàng tháng thay vì trả tất cả cùng một lúc\n• **Trung tâm Y tế Cộng đồng**: Cung cấp chăm sóc theo thang trượt dựa trên thu nhập - bạn trả những gì bạn có thể\n• **Hỗ trợ Đơn thuốc**: Nhiều công ty dược phẩm cung cấp thuốc miễn phí hoặc giá thấp\n• **Chương trình Tiểu bang**: Mỗi tiểu bang có chương trình giúp đỡ với chi phí y tế\n• **Cho Cộng đồng Đông Nam Á**: Nhiều tổ chức cộng đồng có thể giúp bạn đăng ký các chương trình này bằng ngôn ngữ của bạn\n\nĐừng ngại yêu cầu giúp đỡ - đó là quyền của bạn để được chăm sóc sức khỏe giá cả phải chăng!',
      th: 'มีหลายวิธีที่จะได้รับความช่วยเหลือเกี่ยวกับค่ารักษาพยาบาล:\n\n• **ความช่วยเหลือทางการเงินของโรงพยาบาล**: โรงพยาบาลส่วนใหญ่มีโปรแกรมเพื่อช่วยผู้ที่ไม่สามารถจ่ายได้ ถามเกี่ยวกับ "การดูแลการกุศล" หรือ "ความช่วยเหลือทางการเงิน"\n• **แผนการชำระเงิน**: คุณมักจะสามารถตั้งแผนการชำระเงินรายเดือนแทนการจ่ายทั้งหมดในครั้งเดียว\n• **ศูนย์สุขภาพชุมชน**: ให้การดูแลตามระดับรายได้ - คุณจ่ายเท่าที่คุณสามารถจ่ายได้\n• **ความช่วยเหลือใบสั่งยา**: บริษัทยาหลายแห่งเสนอยาฟรีหรือราคาต่ำ\n• **โปรแกรมของรัฐ**: แต่ละรัฐมีโปรแกรมเพื่อช่วยเหลือค่ารักษาพยาบาล\n• **สำหรับชุมชนเอเชียตะวันออกเฉียงใต้**: องค์กรชุมชนหลายแห่งสามารถช่วยคุณสมัครโปรแกรมเหล่านี้ในภาษาของคุณได้\n\nอย่ากลัวที่จะขอความช่วยเหลือ - เป็นสิทธิของคุณที่จะได้รับการดูแลสุขภาพในราคาที่เหมาะสม!',
      hmn: 'Muaj ntau txheej txheem txais kev pab nrog medical costs:\n\n• **Hospital Financial Assistance**: Feem ntau cov hospitals muaj programs los pab neeg uas tsis muaj nyiaj los kho. Nug txog "charity care" lossis "financial assistance"\n• **Payment Plans**: Koj feem ntau tuaj yeem teem monthly payment plans txawm tias kho txhua yam ib zaug\n• **Community Health Centers**: Muab care nyob rau hauv sliding scale raws li income - koj them dab tsi koj tuaj yeem them\n• **Prescription Assistance**: Ntau cov drug companies muab free lossis low-cost medications\n• **State Programs**: Txhua lub state muaj programs los pab nrog medical costs\n• **Rau SEA Communities**: Ntau cov community organizations tuaj yeem pab koj apply rau cov programs no nyob rau hauv koj lus\n\nTsis txhawj xeeb nug kev pab - nws yog koj lub cai los txais affordable healthcare!',
    },
  },
  // Family & Children
  {
    id: 'children-health',
    category: 'family',
    keywords: ['child', 'children', 'kid', 'kids', 'baby', 'infant', 'toddler', 'teen', 'teenager', 'son', 'daughter', 'my child', 'my kid'],
    title: 'Children\'s Health Care',
    content: {
      en: 'Taking care of your children\'s health is important:\n\n• **MyChart for Kids**: You can link your child\'s MyChart account to yours to manage their health\n• **Well-Child Visits**: Regular check-ups are important for growth and development\n• **Vaccinations**: Keep track of your child\'s vaccines through MyChart\n• **School Health**: Many schools require health records - you can share them through MyChart\n• **Common Concerns**: Fever, cough, colds, rashes - know when to see a doctor\n• **Cultural Considerations**: Some SEA families prefer traditional remedies - it\'s okay to discuss both traditional and modern care with your doctor\n• **Language Support**: Always request an interpreter if you need help communicating about your child\'s health\n\nWhat specific question do you have about your child\'s health?',
      vi: 'Chăm sóc sức khỏe của con bạn rất quan trọng:\n\n• **MyChart cho Trẻ em**: Bạn có thể liên kết tài khoản MyChart của con với tài khoản của bạn để quản lý sức khỏe của chúng\n• **Khám Sức khỏe Định kỳ**: Khám định kỳ quan trọng cho sự phát triển\n• **Tiêm chủng**: Theo dõi vaccine của con bạn qua MyChart\n• **Sức khỏe Trường học**: Nhiều trường yêu cầu hồ sơ sức khỏe - bạn có thể chia sẻ qua MyChart\n• **Mối quan tâm Thường gặp**: Sốt, ho, cảm lạnh, phát ban - biết khi nào cần gặp bác sĩ\n• **Xem xét Văn hóa**: Một số gia đình Đông Nam Á thích các biện pháp truyền thống - có thể thảo luận cả chăm sóc truyền thống và hiện đại với bác sĩ\n• **Hỗ trợ Ngôn ngữ**: Luôn yêu cầu thông dịch viên nếu bạn cần trợ giúp giao tiếp về sức khỏe của con\n\nBạn có câu hỏi cụ thể nào về sức khỏe của con bạn?',
      th: 'การดูแลสุขภาพของบุตรหลานของคุณมีความสำคัญ:\n\n• **MyChart สำหรับเด็ก**: คุณสามารถเชื่อมโยงบัญชี MyChart ของบุตรหลานกับบัญชีของคุณเพื่อจัดการสุขภาพของพวกเขา\n• **การเยี่ยมสุขภาพเด็ก**: การตรวจสุขภาพเป็นประจำมีความสำคัญต่อการเจริญเติบโตและการพัฒนา\n• **การฉีดวัคซีน**: ติดตามวัคซีนของบุตรหลานของคุณผ่าน MyChart\n• **สุขภาพโรงเรียน**: โรงเรียนหลายแห่งต้องการบันทึกสุขภาพ - คุณสามารถแบ่งปันผ่าน MyChart\n• **ความกังวลทั่วไป**: ไข้ ไอ หวัด ผื่น - รู้ว่าเมื่อไหร่ควรพบแพทย์\n• **การพิจารณาทางวัฒนธรรม**: ครอบครัวเอเชียตะวันออกเฉียงใต้บางครอบครัวชอบการรักษาแบบดั้งเดิม - ไม่เป็นไรที่จะหารือทั้งการดูแลแบบดั้งเดิมและสมัยใหม่กับแพทย์ของคุณ\n• **การสนับสนุนภาษา**: ขอล่ามเสมอหากคุณต้องการความช่วยเหลือในการสื่อสารเกี่ยวกับสุขภาพของบุตรหลาน\n\nคุณมีคำถามเฉพาะเจาะจงเกี่ยวกับสุขภาพของบุตรหลานของคุณหรือไม่?',
      hmn: 'Coj kev txhawj rau koj cov menyuam kev noj qab haus huv yog qhov tseem ceeb:\n\n• **MyChart rau Cov Menyuam**: Koj tuaj yeem link koj tus menyuam lub MyChart account mus rau koj los manage lawv kev noj qab haus huv\n• **Well-Child Visits**: Regular check-ups yog qhov tseem ceeb rau kev loj hlob thiab development\n• **Vaccinations**: Nco ntsoov koj tus menyuam cov vaccines los ntawm MyChart\n• **School Health**: Ntau cov schools xav tau health records - koj tuaj yeem share lawv los ntawm MyChart\n• **Common Concerns**: Fever, cough, colds, rashes - paub thaum twg mus pom kws kho mob\n• **Cultural Considerations**: Qee cov SEA tsev neeg prefer traditional remedies - nws yog qhov zoo sib tham ob qho traditional thiab modern care nrog koj tus kws kho mob\n• **Language Support**: Txhua lub sij hawm thov tus neeg txhais lus yog koj xav tau kev pab sib tham txog koj tus menyuam kev noj qab haus huv\n\nKoj muaj lus nug tshwj xeeb txog koj tus menyuam kev noj qab haus huv?',
    },
  },
  {
    id: 'elderly-care',
    category: 'family',
    keywords: ['elderly', 'senior', 'old', 'parent', 'grandparent', 'aging', 'older adult', 'my parent', 'my mother', 'my father', 'mom', 'dad'],
    title: 'Caring for Elderly Family Members',
    content: {
      en: 'Caring for elderly parents and relatives is important in SEA cultures:\n\n• **MyChart Family Access**: Link your parent\'s MyChart to yours so you can help manage their appointments and medications\n• **Medication Management**: Help track medications, refills, and side effects through MyChart\n• **Appointment Coordination**: Schedule and manage appointments for elderly family members\n• **Health Monitoring**: Keep track of test results, blood pressure, and other important health numbers\n• **Cultural Respect**: Balance traditional healing practices with modern medicine - discuss both with doctors\n• **Language Barriers**: Always request interpreters for appointments - it\'s important your parent understands everything\n• **Transportation**: Many community organizations help with rides to appointments\n• **Respect for Elders**: In SEA cultures, we honor our elders - make sure their health needs are met with dignity\n\nHow can I help you care for your elderly family member?',
      vi: 'Chăm sóc cha mẹ và người thân cao tuổi rất quan trọng trong văn hóa Đông Nam Á:\n\n• **Truy cập Gia đình MyChart**: Liên kết MyChart của cha mẹ với của bạn để bạn có thể giúp quản lý cuộc hẹn và thuốc của họ\n• **Quản lý Thuốc**: Giúp theo dõi thuốc, tái kê đơn và tác dụng phụ qua MyChart\n• **Phối hợp Cuộc hẹn**: Lên lịch và quản lý cuộc hẹn cho các thành viên gia đình cao tuổi\n• **Giám sát Sức khỏe**: Theo dõi kết quả xét nghiệm, huyết áp và các chỉ số sức khỏe quan trọng khác\n• **Tôn trọng Văn hóa**: Cân bằng các thực hành chữa bệnh truyền thống với y học hiện đại - thảo luận cả hai với bác sĩ\n• **Rào cản Ngôn ngữ**: Luôn yêu cầu thông dịch viên cho các cuộc hẹn - điều quan trọng là cha mẹ bạn hiểu mọi thứ\n• **Vận chuyển**: Nhiều tổ chức cộng đồng giúp đưa đón đến các cuộc hẹn\n• **Tôn trọng Người cao tuổi**: Trong văn hóa Đông Nam Á, chúng ta tôn kính người cao tuổi - đảm bảo nhu cầu sức khỏe của họ được đáp ứng với phẩm giá\n\nTôi có thể giúp bạn chăm sóc thành viên gia đình cao tuổi như thế nào?',
      th: 'การดูแลผู้ปกครองและญาติผู้สูงอายุมีความสำคัญในวัฒนธรรมเอเชียตะวันออกเฉียงใต้:\n\n• **การเข้าถึงครอบครัว MyChart**: เชื่อมโยง MyChart ของผู้ปกครองกับของคุณเพื่อให้คุณสามารถช่วยจัดการการนัดหมายและยาของพวกเขา\n• **การจัดการยา**: ช่วยติดตามยา การเติมยา และผลข้างเคียงผ่าน MyChart\n• **การประสานงานการนัดหมาย**: จัดตารางและจัดการการนัดหมายสำหรับสมาชิกในครอบครัวผู้สูงอายุ\n• **การตรวจสอบสุขภาพ**: ติดตามผลการทดสอบ ความดันโลหิต และตัวเลขสุขภาพที่สำคัญอื่นๆ\n• **การเคารพวัฒนธรรม**: สมดุลการปฏิบัติการรักษาแบบดั้งเดิมกับยาสมัยใหม่ - ปรึกษาทั้งสองกับแพทย์\n• **อุปสรรคทางภาษา**: ขอล่ามเสมอสำหรับการนัดหมาย - สิ่งสำคัญคือผู้ปกครองของคุณเข้าใจทุกอย่าง\n• **การขนส่ง**: องค์กรชุมชนหลายแห่งช่วยเหลือการเดินทางไปยังการนัดหมาย\n• **การเคารพผู้สูงอายุ**: ในวัฒนธรรมเอเชียตะวันออกเฉียงใต้ เรายกย่องผู้สูงอายุ - ตรวจสอบให้แน่ใจว่าความต้องการด้านสุขภาพของพวกเขาได้รับการตอบสนองด้วยศักดิ์ศรี\n\nฉันสามารถช่วยคุณดูแลสมาชิกในครอบครัวผู้สูงอายุได้อย่างไร?',
      hmn: 'Coj kev txhawj rau cov niam txiv thiab neeg tsev neeg qhov loj yog qhov tseem ceeb nyob rau hauv SEA cultures:\n\n• **MyChart Family Access**: Link koj tus niam txiv lub MyChart mus rau koj kom koj tuaj yeem pab manage lawv cov appointments thiab medications\n• **Medication Management**: Pab nco ntsoov medications, refills, thiab side effects los ntawm MyChart\n• **Appointment Coordination**: Schedule thiab manage appointments rau elderly family members\n• **Health Monitoring**: Nco ntsoov test results, blood pressure, thiab lwm important health numbers\n• **Cultural Respect**: Balance traditional healing practices nrog modern medicine - sib tham ob qho nrog doctors\n• **Language Barriers**: Txhua lub sij hawm thov interpreters rau appointments - nws yog qhov tseem ceeb koj tus niam txiv nkag siab txhua yam\n• **Transportation**: Ntau cov community organizations pab nrog rides mus rau appointments\n• **Respect rau Elders**: Nyob rau hauv SEA cultures, peb honor peb cov elders - ua kom lawv health needs tau meet nrog dignity\n\nKuv tuaj yeem pab koj coj kev txhawj rau koj tus elderly family member li cas?',
    },
  },
  // Emergency & Urgent Care
  {
    id: 'emergency-care',
    category: 'emergency',
    keywords: ['emergency', 'urgent', '911', 'ambulance', 'hospital emergency', 'emergency room', 'er', 'urgent care', 'immediate help', 'right now', 'chest pain', 'difficulty breathing', 'severe injury', 'stroke', 'unconscious'],
    title: 'Emergency and Urgent Care',
    content: {
      en: '**For life-threatening emergencies, call 911 immediately!**\n\n**When to go to Emergency Room (ER)**:\n• Chest pain or difficulty breathing\n• Severe injury or trauma\n• Signs of stroke (sudden weakness, trouble speaking)\n• Severe allergic reactions\n• Unconsciousness or severe confusion\n• Severe burns\n• Severe pain that won\'t stop\n\n**When to go to Urgent Care**:\n• Fever in adults or children\n• Minor injuries (cuts, sprains)\n• Infections (ear, sinus, urinary)\n• Rashes or skin problems\n• Minor burns\n• You can\'t see your regular doctor soon enough\n\n**Finding Care**:\n• Use MyChart to find the nearest urgent care or ER\n• Many hospitals have 24/7 emergency services\n• Urgent care centers are often faster and cheaper than ER for non-emergencies\n• You can request an interpreter at any emergency facility\n\n**Remember**: In SEA cultures, we sometimes avoid going to the doctor. But for emergencies, it\'s important to get help right away!',
      vi: '**Đối với các trường hợp khẩn cấp đe dọa tính mạng, hãy gọi 911 ngay lập tức!**\n\n**Khi nào nên đến Phòng Cấp cứu (ER)**:\n• Đau ngực hoặc khó thở\n• Chấn thương nghiêm trọng\n• Dấu hiệu đột quỵ (yếu đột ngột, khó nói)\n• Phản ứng dị ứng nghiêm trọng\n• Bất tỉnh hoặc lú lẫn nghiêm trọng\n• Bỏng nặng\n• Đau dữ dội không dừng\n\n**Khi nào nên đến Chăm sóc Khẩn cấp**:\n• Sốt ở người lớn hoặc trẻ em\n• Chấn thương nhỏ (vết cắt, bong gân)\n• Nhiễm trùng (tai, xoang, tiết niệu)\n• Phát ban hoặc vấn đề về da\n• Bỏng nhẹ\n• Bạn không thể gặp bác sĩ thường xuyên đủ sớm\n\n**Tìm Chăm sóc**:\n• Sử dụng MyChart để tìm chăm sóc khẩn cấp hoặc ER gần nhất\n• Nhiều bệnh viện có dịch vụ cấp cứu 24/7\n• Trung tâm chăm sóc khẩn cấp thường nhanh hơn và rẻ hơn ER cho các trường hợp không khẩn cấp\n• Bạn có thể yêu cầu thông dịch viên tại bất kỳ cơ sở cấp cứu nào\n\n**Nhớ**: Trong văn hóa Đông Nam Á, đôi khi chúng ta tránh đi khám bác sĩ. Nhưng đối với các trường hợp khẩn cấp, điều quan trọng là phải được giúp đỡ ngay lập tức!',
      th: '**สำหรับกรณีฉุกเฉินที่คุกคามชีวิต โทร 911 ทันที!**\n\n**เมื่อไหร่ควรไปที่ห้องฉุกเฉิน (ER)**:\n• เจ็บหน้าอกหรือหายใจลำบาก\n• บาดเจ็บรุนแรงหรือบาดแผล\n• สัญญาณของโรคหลอดเลือดสมอง (อ่อนแรงกะทันหัน พูดลำบาก)\n• ปฏิกิริยาการแพ้รุนแรง\n• ไม่รู้สึกตัวหรือสับสนรุนแรง\n• แผลไหม้รุนแรง\n• อาการปวดรุนแรงที่ไม่หยุด\n\n**เมื่อไหร่ควรไปที่การดูแลฉุกเฉิน**:\n• ไข้ในผู้ใหญ่หรือเด็ก\n• บาดเจ็บเล็กน้อย (บาดแผล ข้อเท้าแพลง)\n• การติดเชื้อ (หู ไซนัส ทางเดินปัสสาวะ)\n• ผื่นหรือปัญหาผิวหนัง\n• แผลไหม้เล็กน้อย\n• คุณไม่สามารถพบแพทย์ประจำของคุณได้เร็วพอ\n\n**การหาการดูแล**:\n• ใช้ MyChart เพื่อหาการดูแลฉุกเฉินหรือ ER ที่ใกล้ที่สุด\n• โรงพยาบาลหลายแห่งมีบริการฉุกเฉิน 24/7\n• ศูนย์ดูแลฉุกเฉินมักจะเร็วกว่าและถูกกว่า ER สำหรับกรณีที่ไม่ฉุกเฉิน\n• คุณสามารถขอล่ามที่สถานพยาบาลฉุกเฉินใดๆ\n\n**จำไว้**: ในวัฒนธรรมเอเชียตะวันออกเฉียงใต้ บางครั้งเราหลีกเลี่ยงการไปพบแพทย์ แต่สำหรับกรณีฉุกเฉิน สิ่งสำคัญคือต้องได้รับความช่วยเหลือทันที!',
      hmn: '**Rau life-threatening emergencies, hu 911 tam sim no!**\n\n**Thaum twg mus rau Emergency Room (ER)**:\n• Chest pain lossis difficulty breathing\n• Severe injury lossis trauma\n• Signs ntawm stroke (sudden weakness, trouble speaking)\n• Severe allergic reactions\n• Unconsciousness lossis severe confusion\n• Severe burns\n• Severe pain uas tsis tuaj yeem tso tseg\n\n**Thaum twg mus rau Urgent Care**:\n• Fever nyob rau hauv adults lossis menyuam\n• Minor injuries (cuts, sprains)\n• Infections (ear, sinus, urinary)\n• Rashes lossis skin problems\n• Minor burns\n• Koj tsis tuaj yeem pom koj regular doctor yam li ntawd\n\n**Nrhiav Care**:\n• Siv MyChart los nrhiav nearest urgent care lossis ER\n• Ntau cov hospitals muaj 24/7 emergency services\n• Urgent care centers feem ntau faster thiab cheaper tshaj ER rau non-emergencies\n• Koj tuaj yeem thov tus neeg txhais lus nyob rau hauv emergency facility twg kuj tau\n\n**Nco ntsoov**: Nyob rau hauv SEA cultures, peb qee zaug tso tseg mus pom kws kho mob. Tab sis rau emergencies, nws yog qhov tseem ceeb txais kev pab tam sim no!',
    },
  },
  // More health conditions common in SEA
  {
    id: 'diabetes-sea',
    category: 'health',
    keywords: ['diabetes', 'diabetic', 'type 2', 'blood sugar high', 'sugar disease', 'đái tháo đường', 'เบาหวาน', 'diabetes type'],
    title: 'Diabetes in Southeast Asian Communities',
    content: {
      en: 'Diabetes (especially Type 2) is very common in Southeast Asian communities:\n\n• **Why it\'s common**: Genetic factors, diet changes, and lifestyle changes when moving to new countries\n• **Important fact**: SEA people often develop diabetes at lower body weights than other groups\n• **Symptoms**: Frequent urination, increased thirst, tiredness, slow healing wounds\n• **Management**: Diet, exercise, medication, and regular blood sugar monitoring\n• **Cultural considerations**: Traditional foods may be high in sugar - work with your doctor to balance traditional and healthy eating\n• **Family history**: If family members have diabetes, you\'re at higher risk\n• **Prevention**: Even small amounts of weight loss and regular exercise can help prevent or delay diabetes\n• **MyChart**: Track your blood sugar levels, medications, and appointments through MyChart\n\nIn traditional medicine, diabetes is often seen as an imbalance. Modern medicine can help restore that balance. Both approaches can work together!',
      vi: 'Bệnh tiểu đường (đặc biệt là Loại 2) rất phổ biến trong cộng đồng Đông Nam Á:\n\n• **Tại sao phổ biến**: Yếu tố di truyền, thay đổi chế độ ăn uống, và thay đổi lối sống khi chuyển đến các quốc gia mới\n• **Thực tế quan trọng**: Người Đông Nam Á thường phát triển bệnh tiểu đường ở trọng lượng cơ thể thấp hơn các nhóm khác\n• **Triệu chứng**: Đi tiểu thường xuyên, tăng khát, mệt mỏi, vết thương chậm lành\n• **Quản lý**: Chế độ ăn uống, tập thể dục, thuốc, và theo dõi đường huyết thường xuyên\n• **Xem xét Văn hóa**: Thực phẩm truyền thống có thể chứa nhiều đường - làm việc với bác sĩ để cân bằng ăn uống truyền thống và lành mạnh\n• **Tiền sử Gia đình**: Nếu thành viên gia đình bị tiểu đường, bạn có nguy cơ cao hơn\n• **Phòng ngừa**: Ngay cả giảm cân nhỏ và tập thể dục thường xuyên có thể giúp ngăn ngừa hoặc trì hoãn bệnh tiểu đường\n• **MyChart**: Theo dõi mức đường huyết, thuốc và cuộc hẹn qua MyChart\n\nTrong y học cổ truyền, bệnh tiểu đường thường được coi là mất cân bằng. Y học hiện đại có thể giúp khôi phục sự cân bằng đó. Cả hai cách tiếp cận có thể hoạt động cùng nhau!',
      th: 'โรคเบาหวาน (โดยเฉพาะประเภท 2) เป็นเรื่องธรรมดามากในชุมชนเอเชียตะวันออกเฉียงใต้:\n\n• **ทำไมจึงเป็นเรื่องธรรมดา**: ปัจจัยทางพันธุกรรม การเปลี่ยนแปลงอาหาร และการเปลี่ยนแปลงวิถีชีวิตเมื่อย้ายไปประเทศใหม่\n• **ข้อเท็จจริงที่สำคัญ**: คนเอเชียตะวันออกเฉียงใต้มักจะเป็นโรคเบาหวานที่น้ำหนักตัวต่ำกว่ากลุ่มอื่นๆ\n• **อาการ**: ปัสสาวะบ่อย กระหายน้ำเพิ่มขึ้น เหนื่อยล้า แผลหายช้า\n• **การจัดการ**: อาหาร การออกกำลังกาย ยา และการตรวจสอบน้ำตาลในเลือดเป็นประจำ\n• **การพิจารณาทางวัฒนธรรม**: อาหารแบบดั้งเดิมอาจมีน้ำตาลสูง - ทำงานร่วมกับแพทย์ของคุณเพื่อสมดุลการกินแบบดั้งเดิมและสุขภาพดี\n• **ประวัติครอบครัว**: หากสมาชิกในครอบครัวเป็นโรคเบาหวาน คุณมีความเสี่ยงสูงขึ้น\n• **การป้องกัน**: แม้การลดน้ำหนักเพียงเล็กน้อยและการออกกำลังกายเป็นประจำสามารถช่วยป้องกันหรือชะลอโรคเบาหวานได้\n• **MyChart**: ติดตามระดับน้ำตาลในเลือด ยา และการนัดหมายผ่าน MyChart\n\nในการแพทย์แผนโบราณ โรคเบาหวานมักถูกมองว่าเป็นความไม่สมดุล การแพทย์สมัยใหม่สามารถช่วยฟื้นฟูความสมดุลนั้นได้ ทั้งสองแนวทางสามารถทำงานร่วมกันได้!',
      hmn: 'Diabetes (tshwj xeeb Type 2) yog qhov tshwj xeeb nyob rau hauv Southeast Asian communities:\n\n• **Vim li cas nws tshwj xeeb**: Genetic factors, diet changes, thiab lifestyle changes thaum hloov mus rau cov countries tshiab\n• **Important fact**: SEA neeg feem ntau develop diabetes nyob rau hauv lower body weights tshaj lwm cov groups\n• **Symptoms**: Frequent urination, increased thirst, tiredness, slow healing wounds\n• **Management**: Diet, exercise, medication, thiab regular blood sugar monitoring\n• **Cultural considerations**: Traditional foods tuaj yeem muaj sugar ntau - ua haujlwm nrog koj tus kws kho mob los balance traditional thiab healthy eating\n• **Family history**: Yog family members muaj diabetes, koj nyob rau hauv higher risk\n• **Prevention**: Txawm tias me me amounts ntawm weight loss thiab regular exercise tuaj yeem pab prevent lossis delay diabetes\n• **MyChart**: Nco ntsoov koj cov blood sugar levels, medications, thiab appointments los ntawm MyChart\n\nNyob rau hauv traditional medicine, diabetes feem ntau pom zoo li ib qho imbalance. Modern medicine tuaj yeem pab restore qhov balance ntawd. Ob qho approaches tuaj yeem ua haujlwm sib nrog!',
    },
  },
  {
    id: 'thalassemia',
    category: 'health',
    keywords: ['thalassemia', 'thalassaemia', 'alpha thalassemia', 'beta thalassemia', 'hemoglobin disorder', 'anemia genetic'],
    title: 'Thalassemia (Common in SEA)',
    content: {
      en: 'Thalassemia is a blood disorder that\'s common in Southeast Asian populations:\n\n• **What it is**: Your body makes less hemoglobin than normal, leading to anemia\n• **Why common in SEA**: It\'s genetic and more common in people from Southeast Asia, Mediterranean, and Middle Eastern regions\n• **Types**: Alpha and Beta thalassemia - can be minor (mild) or major (severe)\n• **Symptoms**: Fatigue, weakness, pale skin, slow growth in children\n• **Testing**: Blood tests can check for thalassemia\n• **Treatment**: Depends on severity - may need blood transfusions, iron chelation, or just monitoring\n• **Family planning**: If both parents carry the gene, children may have severe thalassemia\n• **Cultural understanding**: In traditional medicine, this might be seen as a "weakness" that needs strengthening. Modern treatment can help manage it effectively.\n\nIf you or family members have thalassemia, regular monitoring through MyChart is important!',
      vi: 'Thalassemia là một rối loạn máu phổ biến ở dân số Đông Nam Á:\n\n• **Nó là gì**: Cơ thể bạn tạo ra ít hemoglobin hơn bình thường, dẫn đến thiếu máu\n• **Tại sao phổ biến ở Đông Nam Á**: Nó là di truyền và phổ biến hơn ở người từ Đông Nam Á, Địa Trung Hải và Trung Đông\n• **Các loại**: Alpha và Beta thalassemia - có thể nhẹ hoặc nặng\n• **Triệu chứng**: Mệt mỏi, yếu, da nhợt nhạt, tăng trưởng chậm ở trẻ em\n• **Xét nghiệm**: Xét nghiệm máu có thể kiểm tra thalassemia\n• **Điều trị**: Phụ thuộc vào mức độ nghiêm trọng - có thể cần truyền máu, thải sắt, hoặc chỉ theo dõi\n• **Kế hoạch Gia đình**: Nếu cả hai cha mẹ mang gen, con cái có thể bị thalassemia nặng\n• **Hiểu biết Văn hóa**: Trong y học cổ truyền, điều này có thể được coi là "yếu đuối" cần được tăng cường. Điều trị hiện đại có thể giúp quản lý nó hiệu quả.\n\nNếu bạn hoặc thành viên gia đình bị thalassemia, theo dõi thường xuyên qua MyChart là quan trọng!',
      th: 'ธาลัสซีเมียเป็นความผิดปกติของเลือดที่พบบ่อยในประชากรเอเชียตะวันออกเฉียงใต้:\n\n• **มันคืออะไร**: ร่างกายของคุณสร้างฮีโมโกลบินน้อยกว่าปกติ นำไปสู่โรคโลหิตจาง\n• **ทำไมจึงพบบ่อยในเอเชียตะวันออกเฉียงใต้**: มันเป็นพันธุกรรมและพบบ่อยกว่าในคนจากเอเชียตะวันออกเฉียงใต้ เมดิเตอร์เรเนียน และตะวันออกกลาง\n• **ประเภท**: อัลฟาและเบต้าธาลัสซีเมีย - อาจเป็นแบบเล็กน้อย (อ่อน) หรือแบบใหญ่ (รุนแรง)\n• **อาการ**: เหนื่อยล้า อ่อนแอ ผิวซีด การเจริญเติบโตช้าในเด็ก\n• **การทดสอบ**: การตรวจเลือดสามารถตรวจหาธาลัสซีเมียได้\n• **การรักษา**: ขึ้นอยู่กับความรุนแรง - อาจต้องรับการถ่ายเลือด การขจัดเหล็ก หรือเพียงแค่การตรวจสอบ\n• **การวางแผนครอบครัว**: หากทั้งพ่อและแม่มียีน เด็กอาจเป็นธาลัสซีเมียรุนแรง\n• **ความเข้าใจทางวัฒนธรรม**: ในการแพทย์แผนโบราณ สิ่งนี้อาจถูกมองว่าเป็น "ความอ่อนแอ" ที่ต้องเสริมสร้าง การรักษาสมัยใหม่สามารถช่วยจัดการได้อย่างมีประสิทธิภาพ\n\nหากคุณหรือสมาชิกในครอบครัวเป็นธาลัสซีเมีย การตรวจสอบเป็นประจำผ่าน MyChart เป็นสิ่งสำคัญ!',
      hmn: 'Thalassemia yog ib qho blood disorder uas tshwj xeeb nyob rau hauv Southeast Asian populations:\n\n• **Nws yog dab tsi**: Koj lub cev ua hemoglobin tsawg tshaj qhov tshwj xeeb, coj mus rau anemia\n• **Vim li cas tshwj xeeb nyob rau hauv SEA**: Nws yog genetic thiab tshwj xeeb dua nyob rau hauv neeg los ntawm Southeast Asia, Mediterranean, thiab Middle Eastern regions\n• **Cov hom**: Alpha thiab Beta thalassemia - tuaj yeem minor (mild) lossis major (severe)\n• **Symptoms**: Fatigue, weakness, pale skin, slow growth nyob rau hauv menyuam\n• **Testing**: Blood tests tuaj yeem check rau thalassemia\n• **Treatment**: Depends rau severity - tuaj yeem xav tau blood transfusions, iron chelation, lossis tsuas monitoring\n• **Family planning**: Yog ob niam txiv coj gene, cov menyuam tuaj yeem muaj severe thalassemia\n• **Cultural understanding**: Nyob rau hauv traditional medicine, qhov no tuaj yeem pom zoo li ib qho "weakness" uas xav tau strengthening. Modern treatment tuaj yeem pab manage nws effectively.\n\nYog koj lossis family members muaj thalassemia, regular monitoring los ntawm MyChart yog qhov tseem ceeb!',
    },
  },
  // Mental Health
  {
    id: 'mental-health',
    category: 'health',
    keywords: ['mental health', 'depression', 'anxiety', 'stress', 'sad', 'worried all the time', 'can\'t sleep', 'mental illness', 'emotional', 'feeling down'],
    title: 'Mental Health Support',
    content: {
      en: 'Mental health is just as important as physical health, especially for SEA communities:\n\n• **Common concerns**: Depression, anxiety, stress from adapting to new culture, homesickness, family pressures\n• **It\'s okay to ask for help**: In many SEA cultures, mental health isn\'t discussed openly, but it\'s important to get help\n• **Signs to watch for**: Feeling sad for weeks, constant worry, trouble sleeping, loss of interest in things you used to enjoy\n• **Getting help**: Your doctor can refer you to mental health specialists, or you can find counselors who speak your language\n• **Cultural considerations**: Some traditional healing practices can help, but professional mental health care is also important\n• **Family support**: Talk to trusted family members - they may understand better than you think\n• **MyChart**: You can message your doctor about mental health concerns through MyChart\n• **Crisis help**: If you\'re in crisis, call 988 (Suicide & Crisis Lifeline) - they have interpreters\n\nRemember: Taking care of your mind is not a weakness - it\'s strength!',
      vi: 'Sức khỏe tinh thần cũng quan trọng như sức khỏe thể chất, đặc biệt đối với cộng đồng Đông Nam Á:\n\n• **Mối quan tâm Thường gặp**: Trầm cảm, lo âu, căng thẳng từ việc thích ứng với văn hóa mới, nhớ nhà, áp lực gia đình\n• **Không sao khi yêu cầu giúp đỡ**: Trong nhiều văn hóa Đông Nam Á, sức khỏe tinh thần không được thảo luận công khai, nhưng điều quan trọng là phải được giúp đỡ\n• **Dấu hiệu cần chú ý**: Cảm thấy buồn trong nhiều tuần, lo lắng liên tục, khó ngủ, mất hứng thú với những thứ bạn từng thích\n• **Nhận trợ giúp**: Bác sĩ của bạn có thể giới thiệu bạn đến các chuyên gia sức khỏe tinh thần, hoặc bạn có thể tìm các cố vấn nói ngôn ngữ của bạn\n• **Xem xét Văn hóa**: Một số thực hành chữa bệnh truyền thống có thể giúp, nhưng chăm sóc sức khỏe tinh thần chuyên nghiệp cũng quan trọng\n• **Hỗ trợ Gia đình**: Nói chuyện với các thành viên gia đình đáng tin cậy - họ có thể hiểu hơn bạn nghĩ\n• **MyChart**: Bạn có thể nhắn tin cho bác sĩ về mối quan tâm sức khỏe tinh thần qua MyChart\n• **Trợ giúp Khủng hoảng**: Nếu bạn đang gặp khủng hoảng, hãy gọi 988 (Đường dây Khủng hoảng & Tự tử) - họ có thông dịch viên\n\nNhớ: Chăm sóc tinh thần của bạn không phải là yếu đuối - đó là sức mạnh!',
      th: 'สุขภาพจิตมีความสำคัญเท่ากับสุขภาพกาย โดยเฉพาะสำหรับชุมชนเอเชียตะวันออกเฉียงใต้:\n\n• **ความกังวลทั่วไป**: ภาวะซึมเศร้า ความวิตกกังวล ความเครียดจากการปรับตัวเข้ากับวัฒนธรรมใหม่ ความคิดถึงบ้าน ความกดดันจากครอบครัว\n• **ไม่เป็นไรที่จะขอความช่วยเหลือ**: ในวัฒนธรรมเอเชียตะวันออกเฉียงใต้หลายวัฒนธรรม สุขภาพจิตไม่ถูกพูดคุยอย่างเปิดเผย แต่สิ่งสำคัญคือต้องได้รับความช่วยเหลือ\n• **สัญญาณที่ควรระวัง**: รู้สึกเศร้าเป็นเวลาหลายสัปดาห์ กังวลตลอดเวลา นอนไม่หลับ สูญเสียความสนใจในสิ่งที่คุณเคยชอบ\n• **การรับความช่วยเหลือ**: แพทย์ของคุณสามารถแนะนำคุณไปยังผู้เชี่ยวชาญด้านสุขภาพจิต หรือคุณสามารถหาที่ปรึกษาที่พูดภาษาของคุณได้\n• **การพิจารณาทางวัฒนธรรม**: การปฏิบัติการรักษาแบบดั้งเดิมบางอย่างสามารถช่วยได้ แต่การดูแลสุขภาพจิตแบบมืออาชีพก็มีความสำคัญเช่นกัน\n• **การสนับสนุนครอบครัว**: พูดคุยกับสมาชิกในครอบครัวที่เชื่อถือได้ - พวกเขาอาจเข้าใจดีกว่าที่คุณคิด\n• **MyChart**: คุณสามารถส่งข้อความถึงแพทย์เกี่ยวกับความกังวลด้านสุขภาพจิตผ่าน MyChart\n• **ความช่วยเหลือในภาวะวิกฤต**: หากคุณอยู่ในภาวะวิกฤต โทร 988 (สายด่วนวิกฤตและฆ่าตัวตาย) - พวกเขามีล่าม\n\nจำไว้: การดูแลจิตใจของคุณไม่ใช่ความอ่อนแอ - มันคือความแข็งแกร่ง!',
      hmn: 'Mental health yog zoo li physical health, tshwj xeeb rau SEA communities:\n\n• **Common concerns**: Depression, anxiety, stress los ntawm adapting mus rau culture tshiab, homesickness, family pressures\n• **Nws yog qhov zoo nug kev pab**: Nyob rau hauv ntau SEA cultures, mental health tsis yog sib tham openly, tab sis nws yog qhov tseem ceeb txais kev pab\n• **Signs los saib**: Xav sad rau weeks, constant worry, trouble sleeping, loss ntawm interest nyob rau hauv yam koj siv enjoy\n• **Txais kev pab**: Koj tus kws kho mob tuaj yeem refer koj mus rau mental health specialists, lossis koj tuaj yeem nrhiav counselors uas hais koj lus\n• **Cultural considerations**: Qee traditional healing practices tuaj yeem pab, tab sis professional mental health care kuj tseem ceeb\n• **Family support**: Sib tham nrog trusted family members - lawv tuaj yeem nkag siab zoo dua koj xav\n• **MyChart**: Koj tuaj yeem xa ntawv rau koj tus kws kho mob txog mental health concerns los ntawm MyChart\n• **Crisis help**: Yog koj nyob rau hauv crisis, hu 988 (Suicide & Crisis Lifeline) - lawv muaj interpreters\n\nNco ntsoov: Coj kev txhawj rau koj lub siab tsis yog weakness - nws yog strength!',
    },
  },
  // Common SEA topics & tests
  {
    id: 'ultrasound-basics',
    category: 'health',
    keywords: ['ultrasound', 'sono', 'sound wave test', 'baby scan', 'pregnancy scan'],
    title: 'What an Ultrasound Is',
    content: {
      en: 'Ultrasound uses gentle sound waves to create pictures inside the body. There is no radiation. It is safe for pregnancy and for checking organs.\n\n• **Why it\'s done**: Pregnancy check, gallbladder, kidneys, liver, thyroid, heart, blood vessels\n• **What to expect**: Gel on skin, a handheld probe moved over the area, usually painless\n• **How long**: Often 15–30 minutes\n• **Results**: A radiologist reads the images; your doctor explains them. You can see results in MyChart when ready.\n• **SEA tip**: If you prefer modesty, ask for a same-gender tech and a drape. You can request an interpreter.',
      vi: 'Siêu âm dùng sóng âm nhẹ để tạo hình ảnh bên trong cơ thể. Không có tia bức xạ. An toàn cho thai kỳ và kiểm tra cơ quan.\n\n• **Mục đích**: Khám thai, túi mật, thận, gan, tuyến giáp, tim, mạch máu\n• **Quy trình**: Bôi gel lên da, đầu dò di chuyển trên vùng cần kiểm tra, thường không đau\n• **Thời gian**: Thường 15–30 phút\n• **Kết quả**: Bác sĩ chẩn đoán hình ảnh đọc, bác sĩ của bạn giải thích. Kết quả hiển thị trên MyChart khi sẵn sàng.\n• **Lưu ý SEA**: Nếu bạn muốn kín đáo, hãy yêu cầu kỹ thuật viên cùng giới và tấm che. Bạn có thể yêu cầu thông dịch viên.',
      th: 'อัลตราซาวด์ใช้คลื่นเสียงอ่อนๆ เพื่อสร้างภาพภายในร่างกาย ไม่มีรังสี ปลอดภัยสำหรับการตั้งครรภ์และการตรวจอวัยวะ\n\n• **ทำไมทำ**: ตรวจครรภ์ ถุงน้ำดี ไต ตับ ต่อมไทรอยด์ หัวใจ เส้นเลือด\n• **ขั้นตอน**: ทาเจลบนผิว ใช้หัวตรวจเลื่อนบนบริเวณนั้น โดยทั่วไปไม่เจ็บ\n• **ใช้เวลา**: ประมาณ 15–30 นาที\n• **ผลลัพธ์**: รังสีแพทย์อ่านภาพ แพทย์ของคุณอธิบาย ผลจะแสดงใน MyChart เมื่อพร้อม\n• **เคล็ดลับ SEA**: หากต้องการความมิดชิด ขอเจ้าหน้าที่เพศเดียวกันและผ้าคลุมได้ ขอแปลภาษาก็ได้',
      hmn: 'Ultrasound siv suab nthwv kom ua duab hauv lub cev. Tsis muaj radiation. Nyab xeeb rau cev xeeb tub thiab xyuas cov kabmob.\n\n• **Vim li cas ua**: Kuaj cev xeeb tub, gallbladder, raum, siab, thyroid, plawv, hlab ntsha\n• **Yuav tshwm sim li cas**: Muab gel rau ntawm daim tawv nqaij, tus ntaus ntawv txav saum thaj chaw, feem ntau tsis mob\n• **Lub sij hawm**: Kwv yees 15–30 feeb\n• **Txoj kev tau txais txiaj ntsig**: Radiologist nyeem duab; koj tus kws kho mob piav qhia. Koj pom tau hauv MyChart thaum npaj.\n• **SEA lus qhia**: Yog xav muaj kev ceev ntiag tug, thov tus kws kuaj tib poj niam/tib txivneej thiab daim ntaub npog. Koj tuaj yeem thov tus neeg txhais lus.',
    },
  },
  {
    id: 'hypertension-sea',
    category: 'health',
    keywords: ['blood pressure', 'hypertension', 'high bp', 'bp high'],
    title: 'High Blood Pressure in SEA Communities',
    content: {
      en: 'High blood pressure is common in Southeast Asian communities.\n\n• **Why it matters**: Can harm heart, brain, kidneys, and eyes over time\n• **SEA factors**: Salty sauces, preserved foods, stress, and genetics\n• **What to do**: Reduce salt, use fresh herbs/lemon, walk daily, take medicines as prescribed\n• **Numbers**: Aim <130/80 if advised by your doctor; check regularly\n• **MyChart**: Log home BP readings and review trends with your doctor\n• **Cultural tip**: Traditional broths/teas are fine if low salt; combine with modern care.',
      vi: 'Huyết áp cao phổ biến ở cộng đồng Đông Nam Á.\n\n• **Tại sao quan trọng**: Có thể hại tim, não, thận, mắt theo thời gian\n• **Yếu tố SEA**: Nước mắm mặn, đồ muối, căng thẳng, di truyền\n• **Cần làm**: Giảm muối, dùng rau thơm/chanh, đi bộ hằng ngày, uống thuốc theo chỉ định\n• **Chỉ số**: Nhắm <130/80 nếu bác sĩ khuyên; kiểm tra thường xuyên\n• **MyChart**: Ghi huyết áp tại nhà, xem xu hướng với bác sĩ\n• **Lưu ý văn hóa**: Nước dùng/trà truyền thống được nếu ít muối; kết hợp chăm sóc hiện đại.',
      th: 'ความดันโลหิตสูงพบบ่อยในชุมชนเอเชียตะวันออกเฉียงใต้\n\n• **ทำไมสำคัญ**: อาจทำร้ายหัวใจ สมอง ไต ดวงตาเมื่อเวลาผ่านไป\n• **ปัจจัย SEA**: น้ำปลาเค็ม อาหารดอง ความเครียด พันธุกรรม\n• **ควรทำอะไร**: ลดเค็ม ใช้สมุนไพร/มะนาว เดินทุกวัน กินยาตามแพทย์สั่ง\n• **ตัวเลข**: เป้าหมาย <130/80 ถ้าแพทย์แนะนำ ตรวจสม่ำเสมอ\n• **MyChart**: บันทึกความดันที่บ้านและทบทวนกับแพทย์\n• **เคล็ดลับวัฒนธรรม**: น้ำซุป/ชาแบบดั้งเดิมดื่มได้ถ้าไม่เค็ม จับคู่กับการดูแลสมัยใหม่',
      hmn: 'Siab ntshav siab tshwm ntau hauv SEA communities.\n\n• **Vim li cas tseem ceeb**: Yuav cuam tshuam plawv, hlwb, raum, thiab muag dhau sijhawm\n• **Yam cuam tshuam**: Zaub mov ntsev, kev ntxhov siab, caj ces\n• **Yuav ua li cas**: Txo ntsev, siv tshuaj ntsuab/txiv qaub tshiab, taug kev txhua hnub, noj tshuaj raws li kws kho mob qhia\n• **Tus lej**: Ua kom qis dua 130/80 yog tsim nyog; tshuaj xyuas tsis tu ncua\n• **MyChart**: Sau siab ntshav hauv tsev thiab xyuas nrog kws kho mob\n• **Lus qhia**: Haus kua zaub/tsiaj tshuaj qub yog tsis ntsev; ua ke nrog kev kho niaj hnub.',
    },
  },
  {
    id: 'prenatal-care-sea',
    category: 'family',
    keywords: ['prenatal', 'pregnancy visit', 'ob visit', 'antenatal', 'pregnant check', 'pregnancy care'],
    title: 'Prenatal (Pregnancy) Care',
    content: {
      en: 'Prenatal visits keep mom and baby healthy.\n\n• **Schedule**: Every 4–6 weeks early, then more often near delivery\n• **What happens**: Blood pressure, weight, baby heartbeat, ultrasound when needed\n• **Labs**: Blood/urine tests; for SEA families, screening for Hep B and anemia is important\n• **Nutrition**: Balanced meals, folic acid, iron; balance traditional foods with low-salt, low-sugar choices\n• **Warning signs**: Severe headache, vision changes, heavy bleeding, severe pain—seek care immediately\n• **MyChart**: See labs, ultrasounds, messages, and appointments in one place\n• **Interpreter**: Request one for every visit to discuss plans and results.',
      vi: 'Khám thai giúp mẹ và bé khỏe mạnh.\n\n• **Lịch**: Mỗi 4–6 tuần lúc đầu, sau đó thường xuyên hơn gần ngày sinh\n• **Nội dung**: Đo huyết áp, cân nặng, tim thai, siêu âm khi cần\n• **Xét nghiệm**: Máu/nước tiểu; với gia đình Đông Nam Á, tầm soát viêm gan B và thiếu máu rất quan trọng\n• **Dinh dưỡng**: Ăn cân bằng, bổ sung folic acid, sắt; cân bằng món truyền thống với ít muối, ít đường\n• **Dấu hiệu cảnh báo**: Đau đầu dữ dội, mờ mắt, ra máu nhiều, đau dữ dội—đi khám ngay\n• **MyChart**: Xem xét nghiệm, siêu âm, tin nhắn, lịch hẹn ở một nơi\n• **Thông dịch**: Yêu cầu thông dịch viên cho mỗi lần khám để trao đổi kế hoạch và kết quả.',
      th: 'การฝากครรภ์ช่วยให้แม่และลูกแข็งแรง\n\n• **ตาราง**: ทุก 4–6 สัปดาห์ช่วงแรก จากนั้นถี่ขึ้นใกล้คลอด\n• **ทำอะไรบ้าง**: วัดความดัน น้ำหนัก ฟังเสียงหัวใจทารก อัลตราซาวด์เมื่อจำเป็น\n• **แล็บ**: ตรวจเลือด/ปัสสาวะ; สำหรับครอบครัว SEA การคัดกรองไวรัสตับอักเสบบีและโลหิตจางสำคัญ\n• **โภชนาการ**: อาหารสมดุล โฟลิกและธาตุเหล็ก ลดเค็มลดหวาน ควบคู่อาหารดั้งเดิม\n• **สัญญาณอันตราย**: ปวดหัวรุนแรง เห็นภาพซ้อน เลือดออกมาก เจ็บมาก—รีบพบแพทย์\n• **MyChart**: ดูผลแล็บ อัลตราซาวด์ ข้อความ และนัดหมายในที่เดียว\n• **ล่าม**: ขอใช้ล่ามทุกครั้งเพื่อคุยแผนและผลตรวจได้ชัดเจน',
      hmn: 'Kev kuaj cev xeeb tub pab niam thiab menyuam noj qab haus huv.\n\n• **Sijhawm teem**: 4–6 lis piam thaum pib, tom qab ntawd ze rau hnub yug ces ntxiv zaus\n• **Yuav ua dab tsi**: Ntsuas siab ntshav, ceeb thawj, mloog plawv tus menyuam, ultrasound yog tsim nyog\n• **Kuaj lab**: Kuaj ntshav/zes zis; rau SEA tsev neeg, tshuaj xyuas Hep B thiab ntshav liab tsawg tseem ceeb\n• **Kev noj haus**: Noj kom sib npaug, folic acid thiab hlau; txo ntsev thiab qab zib thaum khaws kev noj zaub mov qub\n• **Kev ceeb toom**: Mob taub hau heev, pom tsis meej, los ntshav ntau, mob loj—mus kuaj tam sim\n• **MyChart**: Saib labs, ultrasounds, lus, thiab kev teem caij hauv ib qho chaw\n• **Neeg txhais lus**: Thov txhua zaug mus kuaj kom tham txog kev npaj thiab txiaj ntsig kom meej.',
    },
  },
];

export function searchKnowledgeBase(query: string, language: string = 'en'): KnowledgeItem | null {
  const lowerQuery = query.toLowerCase().trim();
  
  // Skip very short queries or simple greetings
  if (lowerQuery.length < 3 || lowerQuery.match(/^(hi|hello|hey|greetings|good morning|good afternoon|good evening|thanks|thank you|bye|goodbye)$/i)) {
    return null;
  }
  
  // Remove common question words but keep important terms
  const questionWords = ['what', 'is', 'tell', 'me', 'about', 'explain', 'how', 'why', 'can', 'you', 'help', 'with', 'my', 'the', 'a', 'an', 'i', 'need', 'want', 'to', 'know'];
  const importantTerms = [
    'medicaid',
    'medicare',
    'insurance',
    'financial',
    'cost',
    'bill',
    'child',
    'children',
    'elderly',
    'parent',
    'emergency',
    'urgent',
    'diabetes',
    'thalassemia',
    'mental',
    'depression',
    'ultrasound',
    'blood',
    'pressure',
    'hepatitis',
    'pregnancy',
    'prenatal',
  ];
  const queryWords = lowerQuery.split(/\s+/).filter(word => {
    const isQuestionWord = questionWords.includes(word);
    const isImportant = importantTerms.includes(word);
    return (!isQuestionWord || isImportant) && word.length > 1;
  });
  
  // If after filtering we have no meaningful words, return null
  if (queryWords.length === 0) {
    return null;
  }
  
  // Score each knowledge item
  let bestMatch: { item: KnowledgeItem; score: number } | null = null;
  
  for (const item of knowledgeBase) {
    let score = 0;
    
    // Check keywords - exact matches get highest priority
    for (const keyword of item.keywords) {
      const lowerKeyword = keyword.toLowerCase();
      // Exact keyword match
      if (lowerQuery === lowerKeyword || lowerQuery.includes(' ' + lowerKeyword + ' ') || lowerQuery.startsWith(lowerKeyword + ' ') || lowerQuery.endsWith(' ' + lowerKeyword)) {
        score += 100;
      }
      // Partial keyword match
      if (lowerQuery.includes(lowerKeyword) || lowerKeyword.includes(lowerQuery)) {
        score += 50;
      }
      // Word-by-word matching
      for (const word of queryWords) {
        if (word.length > 2) {
          if (lowerKeyword === word) {
            score += 40;
          } else if (lowerKeyword.includes(word) || word.includes(lowerKeyword)) {
            score += 20;
          }
        }
      }
    }
    
    // Check title
    const lowerTitle = item.title.toLowerCase();
    if (lowerTitle === lowerQuery || lowerQuery.includes(lowerTitle) || lowerTitle.includes(lowerQuery)) {
      score += 60;
    }
    for (const word of queryWords) {
      if (lowerTitle.includes(word)) {
        score += 25;
      }
    }
    
    // Check category
    if (lowerQuery.includes(item.category) || item.category.includes(lowerQuery)) {
      score += 20;
    }
    
    if (score > 0 && (!bestMatch || score > bestMatch.score)) {
      bestMatch = { item, score };
    }
  }
  
  // Return match if score is high enough (lowered threshold for better matching)
  return bestMatch && bestMatch.score >= 15 ? bestMatch.item : null;
}

export function getKnowledgeResponse(item: KnowledgeItem, language: string): string {
  return item.content[language] || item.content.en || 'I can help you with that. What would you like to know?';
}

