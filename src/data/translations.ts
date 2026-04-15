// ──────────────────────────────────────────────────────────────
// Multilingual UI Strings — EN, BM, ZH, TA
// Static UI labels use these; dynamic AI content is translated via Gemini
// ──────────────────────────────────────────────────────────────

export type Language = 'en' | 'bm' | 'zh' | 'ta';

export const languageNames: Record<Language, string> = {
  en: 'English',
  bm: 'Bahasa Melayu',
  zh: '中文',
  ta: 'தமிழ்',
};

type TranslationKey =
  | 'welcome_title'
  | 'welcome_subtitle'
  | 'tagline'
  | 'insert_mykad'
  | 'insert_mykad_desc'
  | 'scan_qr'
  | 'scan_qr_desc'
  | 'powered_by'
  | 'my_wallet'
  | 'your_credentials'
  | 'logout'
  | 'view_services'
  | 'eligible_services_title'
  | 'eligible_services_subtitle'
  | 'back_to_wallet'
  | 'verified'
  | 'why_you_qualify'
  | 'accept_activate'
  | 'confirm_activation'
  | 'will_share'
  | 'will_not_share'
  | 'confirm_and_activate'
  | 'activating'
  | 'success_title'
  | 'success_desc'
  | 'return_to_wallet'
  | 'check_other'
  | 'ask_ai'
  | 'ai_assistant'
  | 'crisis_mode'
  | 'crisis_title'
  | 'crisis_subtitle'
  | 'explain_token'
  | 'calculate_benefit'
  | 'next_recommended'
  | 'history_insights'
  | 'select_language'
  | 'voice_guide'
  | 'official_verified'
  | 'non_transferable'
  | 'expiry_warning'
  | 'loading_ai';

export const translations: Record<Language, Record<TranslationKey, string>> = {
  en: {
    welcome_title: 'Welcome to HakKu',
    welcome_subtitle: 'Access public services securely using your national ID',
    tagline: 'Stop applying. Start receiving.',
    insert_mykad: 'Insert MyKad',
    insert_mykad_desc: 'Insert MyKad into kiosk',
    scan_qr: 'Scan MyDigital ID QR',
    scan_qr_desc: 'Open MyDigital ID app and scan',
    powered_by: 'Powered by MyDigital ID',
    my_wallet: 'My Eligibility Wallet',
    your_credentials: 'Your verified credentials',
    logout: 'Logout',
    view_services: 'View All Services',
    eligible_services_title: "Services You're Eligible For",
    eligible_services_subtitle: 'AI-ranked based on your eligibility tokens',
    back_to_wallet: 'Back to Wallet',
    verified: 'Verified',
    why_you_qualify: 'Why You Qualify',
    accept_activate: 'Accept & Activate',
    confirm_activation: 'Confirm Service Activation',
    will_share: 'Will share:',
    will_not_share: 'Will NOT share:',
    confirm_and_activate: 'Confirm & Activate',
    activating: 'Activating service securely...',
    success_title: 'Service activated successfully!',
    success_desc: 'has been added to your account',
    return_to_wallet: 'Return to Wallet',
    check_other: 'Check Other Services',
    ask_ai: 'Ask HakKu AI',
    ai_assistant: 'HakKu AI Assistant',
    crisis_mode: '🚨 Flood Relief Mode',
    crisis_title: 'Emergency Flood Assistance',
    crisis_subtitle: 'Find disaster relief services available for you',
    explain_token: 'Explain this token',
    calculate_benefit: 'Calculate my benefit',
    next_recommended: 'Recommended Next',
    history_insights: 'AI Insights',
    select_language: 'Select Language',
    voice_guide: 'Voice Guide',
    official_verified: 'Official source verified',
    non_transferable: 'Non-transferable',
    expiry_warning: 'Expiring soon',
    loading_ai: 'HakKu AI is thinking...',
  },
  bm: {
    welcome_title: 'Selamat Datang ke HakKu',
    welcome_subtitle: 'Akses perkhidmatan awam dengan selamat menggunakan ID kebangsaan anda',
    tagline: 'Berhenti memohon. Mula menerima.',
    insert_mykad: 'Masukkan MyKad',
    insert_mykad_desc: 'Masukkan MyKad ke dalam kiosk',
    scan_qr: 'Imbas QR MyDigital ID',
    scan_qr_desc: 'Buka aplikasi MyDigital ID dan imbas',
    powered_by: 'Dikuasakan oleh MyDigital ID',
    my_wallet: 'Dompet Kelayakan Saya',
    your_credentials: 'Kelayakan anda yang disahkan',
    logout: 'Log Keluar',
    view_services: 'Lihat Semua Perkhidmatan',
    eligible_services_title: 'Perkhidmatan Yang Anda Layak',
    eligible_services_subtitle: 'Diisih AI berdasarkan token kelayakan anda',
    back_to_wallet: 'Kembali ke Dompet',
    verified: 'Disahkan',
    why_you_qualify: 'Kenapa Anda Layak',
    accept_activate: 'Terima & Aktifkan',
    confirm_activation: 'Sahkan Pengaktifan Perkhidmatan',
    will_share: 'Akan dikongsi:',
    will_not_share: 'TIDAK akan dikongsi:',
    confirm_and_activate: 'Sahkan & Aktifkan',
    activating: 'Mengaktifkan perkhidmatan dengan selamat...',
    success_title: 'Perkhidmatan berjaya diaktifkan!',
    success_desc: 'telah ditambah ke akaun anda',
    return_to_wallet: 'Kembali ke Dompet',
    check_other: 'Semak Perkhidmatan Lain',
    ask_ai: 'Tanya HakKu AI',
    ai_assistant: 'Pembantu AI HakKu',
    crisis_mode: '🚨 Mod Bantuan Banjir',
    crisis_title: 'Bantuan Kecemasan Banjir',
    crisis_subtitle: 'Cari perkhidmatan bantuan bencana untuk anda',
    explain_token: 'Terangkan token ini',
    calculate_benefit: 'Kira manfaat saya',
    next_recommended: 'Disyorkan Seterusnya',
    history_insights: 'Pandangan AI',
    select_language: 'Pilih Bahasa',
    voice_guide: 'Panduan Suara',
    official_verified: 'Sumber rasmi disahkan',
    non_transferable: 'Tidak boleh dipindah milik',
    expiry_warning: 'Hampir tamat tempoh',
    loading_ai: 'HakKu AI sedang berfikir...',
  },
  zh: {
    welcome_title: '欢迎使用 HakKu',
    welcome_subtitle: '使用您的国民身份证安全访问公共服务',
    tagline: '不再申请，直接领取。',
    insert_mykad: '插入 MyKad',
    insert_mykad_desc: '将 MyKad 插入亭机',
    scan_qr: '扫描 MyDigital ID 二维码',
    scan_qr_desc: '打开 MyDigital ID 应用并扫描',
    powered_by: '由 MyDigital ID 驱动',
    my_wallet: '我的资格钱包',
    your_credentials: '您已验证的资格',
    logout: '退出',
    view_services: '查看所有服务',
    eligible_services_title: '您有资格获得的服务',
    eligible_services_subtitle: 'AI 根据您的资格代币排序',
    back_to_wallet: '返回钱包',
    verified: '已验证',
    why_you_qualify: '为什么您符合资格',
    accept_activate: '接受并激活',
    confirm_activation: '确认服务激活',
    will_share: '将分享：',
    will_not_share: '不会分享：',
    confirm_and_activate: '确认并激活',
    activating: '正在安全激活服务...',
    success_title: '服务激活成功！',
    success_desc: '已添加到您的账户',
    return_to_wallet: '返回钱包',
    check_other: '查看其他服务',
    ask_ai: '咨询 HakKu AI',
    ai_assistant: 'HakKu AI 助手',
    crisis_mode: '🚨 水灾救援模式',
    crisis_title: '紧急水灾援助',
    crisis_subtitle: '查找为您提供的灾难救援服务',
    explain_token: '解释此代币',
    calculate_benefit: '计算我的福利',
    next_recommended: '推荐下一步',
    history_insights: 'AI 见解',
    select_language: '选择语言',
    voice_guide: '语音引导',
    official_verified: '官方来源已验证',
    non_transferable: '不可转让',
    expiry_warning: '即将到期',
    loading_ai: 'HakKu AI 正在思考...',
  },
  ta: {
    welcome_title: 'HakKu க்கு வரவேற்கிறோம்',
    welcome_subtitle: 'உங்கள் தேசிய அடையாள அட்டையைப் பயன்படுத்தி பொது சேவைகளை பாதுகாப்பாக அணுகவும்',
    tagline: 'விண்ணப்பிப்பதை நிறுத்துங்கள். பெறத் தொடங்குங்கள்.',
    insert_mykad: 'MyKad செருகவும்',
    insert_mykad_desc: 'MyKad ஐ கியோஸ்கில் செருகவும்',
    scan_qr: 'MyDigital ID QR ஸ்கேன்',
    scan_qr_desc: 'MyDigital ID ஆப்பைத் திறந்து ஸ்கேன் செய்யவும்',
    powered_by: 'MyDigital ID ஆல் இயக்கப்படுகிறது',
    my_wallet: 'எனது தகுதி பணப்பை',
    your_credentials: 'உங்கள் சரிபார்க்கப்பட்ட தகுதிகள்',
    logout: 'வெளியேறு',
    view_services: 'அனைத்து சேவைகளையும் பார்',
    eligible_services_title: 'நீங்கள் தகுதியான சேவைகள்',
    eligible_services_subtitle: 'உங்கள் தகுதி டோக்கன்கள் அடிப்படையில் AI வரிசைப்படுத்தியது',
    back_to_wallet: 'பணப்பைக்கு திரும்பு',
    verified: 'சரிபார்க்கப்பட்டது',
    why_you_qualify: 'நீங்கள் ஏன் தகுதியானவர்',
    accept_activate: 'ஏற்று & செயல்படுத்து',
    confirm_activation: 'சேவை செயல்படுத்தலை உறுதிப்படுத்தவும்',
    will_share: 'பகிரப்படும்:',
    will_not_share: 'பகிரப்படாது:',
    confirm_and_activate: 'உறுதிப்படுத்து & செயல்படுத்து',
    activating: 'சேவையை பாதுகாப்பாக செயல்படுத்துகிறது...',
    success_title: 'சேவை வெற்றிகரமாக செயல்படுத்தப்பட்டது!',
    success_desc: 'உங்கள் கணக்கில் சேர்க்கப்பட்டது',
    return_to_wallet: 'பணப்பைக்கு திரும்பு',
    check_other: 'மற்ற சேவைகளை பாரு',
    ask_ai: 'HakKu AI கேள்',
    ai_assistant: 'HakKu AI உதவியாளர்',
    crisis_mode: '🚨 வெள்ள நிவாரண பயன்முறை',
    crisis_title: 'அவசர வெள்ள உதவி',
    crisis_subtitle: 'உங்களுக்கான பேரிடர் நிவாரண சேவைகளைக் கண்டறியவும்',
    explain_token: 'இந்த டோக்கனை விளக்கு',
    calculate_benefit: 'எனது நன்மையை கணக்கிடு',
    next_recommended: 'அடுத்ததாக பரிந்துரைக்கப்பட்டது',
    history_insights: 'AI நுண்ணறிவுகள்',
    select_language: 'மொழியைத் தேர்ந்தெடுக்கவும்',
    voice_guide: 'குரல் வழிகாட்டி',
    official_verified: 'அதிகாரப்பூர்வ ஆதாரம் சரிபார்க்கப்பட்டது',
    non_transferable: 'மாற்ற இயலாது',
    expiry_warning: 'விரைவில் காலாவதியாகும்',
    loading_ai: 'HakKu AI சிந்திக்கிறது...',
  },
};
