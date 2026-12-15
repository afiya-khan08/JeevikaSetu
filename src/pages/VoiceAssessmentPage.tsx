import { useState, useEffect } from 'react';
import type { View } from '../App';

interface Props {
  navigate: (v: View) => void;
  lang: string;
  setLang: (l: string) => void;
}

type QType = 'text' | 'options' | 'multiselect';

interface Question {
  id: number;
  field: string;
  en: string;
  hi: string;
  type: QType;
  placeholder?: string;
  options?: string[];
  optionsHi?: string[];
}

const QUESTIONS: Question[] = [
  {
    id: 1, field: 'name',
    en: "Hello! I'm your PM-AJAY Livelihood Assistant. What is your full name?",
    hi: "नमस्ते! मैं आपकी PM-AJAY जीविका सहायक हूँ। आपका पूरा नाम क्या है?",
    type: 'text', placeholder: 'Enter your full name / अपना नाम दर्ज करें',
  },
  {
    id: 2, field: 'age',
    en: "How old are you?",
    hi: "आपकी उम्र क्या है?",
    type: 'text', placeholder: 'e.g. 28',
  },
  {
    id: 3, field: 'location',
    en: "Where do you currently live? Please share your village/ward, block and district.",
    hi: "आप अभी कहाँ रहते हैं? कृपया अपना गाँव/वार्ड, ब्लॉक और जिला बताएं।",
    type: 'text', placeholder: 'Village/Ward, Block, District, State',
  },
  {
    id: 4, field: 'preferred_location',
    en: "Where would you prefer to work or receive training?",
    hi: "आप काम या प्रशिक्षण के लिए कहाँ जाना पसंद करेंगे?",
    type: 'options',
    options: ['Within my village/ward only', 'Within 5–10 km', 'Anywhere in my district', 'Anywhere in the state', 'Open to relocating'],
    optionsHi: ['केवल मेरे गाँव/वार्ड में', '5–10 किमी के भीतर', 'मेरे जिले में कहीं भी', 'राज्य में कहीं भी', 'स्थानांतरित होने के लिए तैयार'],
  },
  {
    id: 5, field: 'language',
    en: "What is your preferred language for this assessment and future communications?",
    hi: "इस मूल्यांकन और भविष्य की जानकारी के लिए आपकी पसंदीदा भाषा क्या है?",
    type: 'options',
    options: ['English', 'Hindi / हिन्दी', 'Bengali / বাংলা', 'Telugu / తెలుగు', 'Marathi / मराठी', 'Tamil / தமிழ்', 'Other'],
    optionsHi: ['English', 'हिन्दी', 'बाँग्ला', 'तेलुगु', 'मराठी', 'तमिल', 'अन्य'],
  },
  {
    id: 6, field: 'education',
    en: "What is your highest level of education?",
    hi: "आपने कहाँ तक पढ़ाई की है?",
    type: 'options',
    options: ['No formal education', 'Primary (up to Class 5)', 'Secondary (Class 10)', 'Higher Secondary (Class 12)', 'Diploma / ITI', 'Graduate or above'],
    optionsHi: ['कोई औपचारिक शिक्षा नहीं', 'प्राथमिक (कक्षा 5 तक)', 'माध्यमिक (कक्षा 10)', 'उच्च माध्यमिक (कक्षा 12)', 'डिप्लोमा / आईटीआई', 'स्नातक या उससे ऊपर'],
  },
  {
    id: 7, field: 'traditional_occupation',
    en: "What is your family's traditional occupation or trade?",
    hi: "आपके परिवार का पारंपरिक व्यवसाय या काम क्या है?",
    type: 'options',
    options: ['Farming / Agriculture', 'Weaving / Textile craft', 'Carpentry / Construction', 'Pottery / Artisan craft', 'Fishing / Animal husbandry', 'Trading / Commerce', 'Cooking / Food processing', 'Healthcare / Traditional medicine', 'No traditional trade', 'Other'],
    optionsHi: ['खेती / कृषि', 'बुनाई / कपड़ा कारीगरी', 'बढ़ईगिरी / निर्माण', 'कुम्हारी / कारीगरी', 'मछली पालन / पशुपालन', 'व्यापार / वाणिज्य', 'खाना पकाना / खाद्य प्रसंस्करण', 'स्वास्थ्य / पारंपरिक चिकित्सा', 'कोई पारंपरिक व्यवसाय नहीं', 'अन्य'],
  },
  {
    id: 8, field: 'current_work',
    en: "What is your current work or livelihood situation?",
    hi: "आप अभी क्या काम करते हैं?",
    type: 'options',
    options: ['Employed (salaried / regular)', 'Self-employed / own business', 'Daily wage worker', 'Seasonal worker', 'Homemaker seeking income', 'Looking for work / unemployed', 'Student', 'Other'],
    optionsHi: ['नौकरी (वेतनभोगी / नियमित)', 'स्वरोजगार / खुद का व्यवसाय', 'दैनिक मजदूर', 'मौसमी मजदूर', 'गृहणी, आय की तलाश में', 'काम की तलाश में / बेरोजगार', 'छात्र', 'अन्य'],
  },
  {
    id: 9, field: 'skills',
    en: "Which of these skills do you already have? (Select all that apply)",
    hi: "इनमें से आपके पास पहले से कौन सी दक्षताएँ हैं? (सभी सही उत्तर चुनें)",
    type: 'multiselect',
    options: ['Farming / Cultivation', 'Weaving / Embroidery / Textile', 'Carpentry / Masonry / Plumbing', 'Tailoring / Sewing / Garments', 'Cooking / Baking / Food processing', 'Computer / Mobile / Digital', 'Vehicle driving (2W / 3W / 4W)', 'Healthcare / Nursing / ASHA', 'Teaching / Training / Coaching', 'Sales / Retail / Trading', 'Construction / Labour', 'Pottery / Artisan / Handicraft'],
    optionsHi: ['खेती / कृषि', 'बुनाई / कढ़ाई / कपड़ा', 'बढ़ईगिरी / राजमिस्त्री / प्लंबिंग', 'सिलाई / कपड़े बनाना', 'खाना पकाना / बेकरी / खाद्य प्रसंस्करण', 'कंप्यूटर / मोबाइल / डिजिटल', 'वाहन चलाना (2W / 3W / 4W)', 'स्वास्थ्य / नर्सिंग / ASHA', 'शिक्षण / प्रशिक्षण', 'बिक्री / खुदरा / व्यापार', 'निर्माण / श्रम', 'मिट्टी के बर्तन / हस्तशिल्प'],
  },
  {
    id: 10, field: 'skills_to_learn',
    en: "What skills or trades would you like to learn or improve?",
    hi: "आप कौन सी दक्षताएँ या व्यवसाय सीखना या बेहतर करना चाहते हैं?",
    type: 'options',
    options: ['A specific technical / trade skill', 'Computer / Digital / IT skill', 'Business / Enterprise skill', 'Healthcare / Paramedical skill', 'Language / Communication skill', 'Agri-processing / Food tech', 'Tourism / Hospitality / FSSAI', 'Financial / Banking / Insurance skill', 'I want to improve my current skill', 'I am not sure yet'],
    optionsHi: ['एक विशिष्ट तकनीकी / व्यापार दक्षता', 'कंप्यूटर / डिजिटल / आईटी दक्षता', 'व्यवसाय / उद्यम दक्षता', 'स्वास्थ्य / पैरामेडिकल दक्षता', 'भाषा / संवाद दक्षता', 'कृषि-प्रसंस्करण / खाद्य प्रौद्योगिकी', 'पर्यटन / आतिथ्य / FSSAI', 'वित्तीय / बैंकिंग / बीमा दक्षता', 'मैं अपनी वर्तमान दक्षता सुधारना चाहता/चाहती हूँ', 'मुझे अभी पता नहीं'],
  },
  {
    id: 11, field: 'interests',
    en: "What are your main interests and livelihood aspirations?",
    hi: "आपकी मुख्य रुचियाँ और जीविका आकांक्षाएं क्या हैं?",
    type: 'options',
    options: ['Start my own business / enterprise', 'Get a stable salaried job', 'Learn a new trade and upgrade', 'Become a trainer / teacher', 'Work from home or nearby', 'Earn more in my current field', 'Work in another city / state', 'Support family business'],
    optionsHi: ['खुद का व्यवसाय / उद्यम शुरू करना', 'एक स्थिर वेतनभोगी नौकरी पाना', 'नई दक्षता सीखना और आगे बढ़ना', 'प्रशिक्षक / शिक्षक बनना', 'घर पर या पास में काम करना', 'अपने वर्तमान क्षेत्र में अधिक कमाना', 'दूसरे शहर / राज्य में काम करना', 'पारिवारिक व्यवसाय में सहायता'],
  },
  {
    id: 12, field: 'employment_pref',
    en: "Do you prefer wage employment (fixed salary) or self-employment?",
    hi: "आप मजदूरी रोजगार (निश्चित वेतन) या स्वरोजगार पसंद करते हैं?",
    type: 'options',
    options: ['Wage employment — I prefer a fixed salary', 'Self-employment — I want my own enterprise', 'Apprenticeship — earn while I learn', 'Either is fine — open to both'],
    optionsHi: ['मजदूरी रोजगार — मुझे निश्चित वेतन पसंद है', 'स्वरोजगार — मैं अपना उद्यम चाहता/चाहती हूँ', 'शिक्षुता — सीखते हुए कमाना', 'दोनों ठीक हैं — मैं खुला/खुली हूँ'],
  },
  {
    id: 13, field: 'restrictions',
    en: "Do you have any physical, mobility, work-location, or other restrictions we should consider when making recommendations?",
    hi: "क्या आपकी कोई शारीरिक, गतिशीलता, कार्यस्थान या अन्य सीमाएँ हैं जिन्हें हम सिफारिशें करते समय ध्यान में रखें?",
    type: 'options',
    options: [
      'No restrictions — I am fully available',
      'Prefer to work from home or very nearby only',
      'Physical limitation — prefer light or sedentary work',
      'Caring for family — limited working hours',
      'Seasonal availability only (certain months)',
      'Hearing or speech impairment',
      'Visual impairment',
      'Other restriction (I will describe)',
    ],
    optionsHi: [
      'कोई सीमा नहीं — मैं पूरी तरह उपलब्ध हूँ',
      'घर पर या बहुत पास में काम करना पसंद है',
      'शारीरिक सीमा — हल्का काम पसंद है',
      'परिवार की देखभाल — सीमित कार्य समय',
      'केवल मौसमी उपलब्धता (कुछ महीने)',
      'सुनने या बोलने में समस्या',
      'दृष्टि दोष',
      'अन्य सीमा (मैं बताऊँगा/बताऊँगी)',
    ],
  },
  {
    id: 14, field: 'career_history',
    en: "Can you briefly describe any previous work experience or career history? (Even informal work, seasonal labour or family business counts.)",
    hi: "क्या आप अपने पिछले काम या करियर के बारे में संक्षेप में बता सकते हैं? (अनौपचारिक काम, मौसमी मजदूरी या पारिवारिक व्यवसाय भी मायने रखता है।)",
    type: 'text',
    placeholder: 'e.g. Worked as a handloom weaver for 8 years, also helped with farming seasonally...',
  },
];

const SPEECH_LANG_MAP: Record<string, string> = {
  'EN': 'en-IN',
  'हिं': 'hi-IN',
  'বাং': 'bn-IN',
  'తె': 'te-IN',
  'ਪੰ': 'pa-IN',
  'मर': 'mr-IN',
  'ગુ': 'gu-IN',
  'ಕ': 'kn-IN',
  'த': 'ta-IN',
  'മ': 'ml-IN',
  'ଓ': 'or-IN',
  'অস': 'as-IN',
};

function speakText(text: string, langCode: string) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = SPEECH_LANG_MAP[langCode] || 'en-IN';
  utterance.rate = 0.88;
  utterance.pitch = 1.0;
  window.speechSynthesis.speak(utterance);
}

const LANG_LABELS: Record<string, string> = {
  EN: 'English',
  'हिं': 'हिन्दी',
  'বাং': 'Bengali',
  'తె': 'Telugu',
  'ਪੰ': 'Punjabi',
  'मर': 'Marathi',
  'ગુ': 'Gujarati',
  'ಕ': 'Kannada',
  'த': 'தமிழ்',
  'മ': 'മലയാളം',
  'ଓ': 'ଓଡ଼ିଆ',
  'অস': 'অসমীয়া',
};

const ASSESSMENT_LANGS = ['English', 'Hindi / हिन्दी', 'Bengali / বাংলা', 'Telugu / తెలుగు', 'Marathi / मराठी', 'Tamil / தமிழ்'];

function isHindi(lang: string) {
  return lang === 'हिं';
}

export default function VoiceAssessmentPage({ navigate, lang, setLang }: Props) {
  const [step, setStep] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [selectedMulti, setSelectedMulti] = useState<string[]>([]);
  const [textInput, setTextInput] = useState('');
  const [aiTyping, setAiTyping] = useState(false);
  const [displayedQuestion, setDisplayedQuestion] = useState('');
  const [assessmentLang, setAssessmentLang] = useState('English');

  const hi = isHindi(lang);
  const currentQ = QUESTIONS[step - 1];
  const progress = step === 0 ? 0 : (step / QUESTIONS.length) * 100;

  const getQuestion = (q: Question) => (hi ? q.hi : q.en);
  const getOptions = (q: Question) => (hi && q.optionsHi ? q.optionsHi : q.options) || [];

  useEffect(() => {
    if (step > 0 && currentQ) {
      setAiTyping(true);
      setDisplayedQuestion('');
      setSelectedOption(null);
      setSelectedMulti([]);
      setTextInput('');
      setTranscript('');
      let i = 0;
      const text = getQuestion(currentQ);
      speakText(text, lang);
      const interval = setInterval(() => {
        i++;
        setDisplayedQuestion(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          setAiTyping(false);
        }
      }, 20);
      return () => clearInterval(interval);
    }
    return () => { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); };
  }, [step, lang]);

  function startListening() {
    setIsListening(true);
    setTranscript('');
    setTimeout(() => {
      const sampleResponses: Record<number, string> = {
        1: 'Savita Kumari',
        2: '34',
        3: 'Varanasi, Uttar Pradesh',
        14: 'I have been doing handloom weaving for about 8 years from home...',
      };
      setTranscript(sampleResponses[step] || 'Understood. Please also tap an option below if available.');
      setTimeout(() => setIsListening(false), 800);
    }, 2500);
  }

  function getCurrentValue(): string | string[] | null {
    if (!currentQ) return null;
    if (currentQ.type === 'text') return textInput.trim() || transcript.trim() || null;
    if (currentQ.type === 'multiselect') return selectedMulti.length > 0 ? selectedMulti : null;
    return selectedOption;
  }

  function handleNext() {
    const val = getCurrentValue();
    if (!val) return;
    setAnswers({ ...answers, [currentQ.field]: val });
    if (step >= QUESTIONS.length) {
      navigate('profile');
    } else {
      setStep(step + 1);
    }
  }

  function toggleMulti(opt: string) {
    setSelectedMulti(prev =>
      prev.includes(opt) ? prev.filter(x => x !== opt) : [...prev, opt]
    );
  }

  const canProceed = !!getCurrentValue();

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-12">
      <div className="max-w-2xl mx-auto px-4 pt-8">

        {/* Progress */}
        {step > 0 && (
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-[#4a5568]">
                Question {step} of {QUESTIONS.length}
              </span>
              <div className="flex items-center gap-3">
                <span className="text-xs bg-[#e8eef8] text-[#2a5298] px-2 py-0.5 rounded-full font-medium">
                  {hi ? 'हिन्दी' : 'English'}
                </span>
                <span className="text-sm text-[#9ca3af]">{Math.round(progress)}%</span>
              </div>
            </div>
            <div className="h-2 bg-[#e2e8f0] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#1B3A6B] to-[#FF9933] rounded-full progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {step === 0 ? (
          /* Intro screen */
          <div className="text-center fade-in-up">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#e2e8f0] mb-6">
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full bg-[#1B3A6B] flex items-center justify-center shadow-lg">
                    <span className="text-4xl">🎙️</span>
                  </div>
                  <div className="absolute inset-0 rounded-full border-4 border-[#FF9933] opacity-30 pulse-ring"></div>
                </div>
              </div>
              <h1 className="font-serif text-2xl font-bold text-[#1B3A6B] mb-2">
                Voice Assessment
              </h1>
              <p className="text-xs font-medium text-[#9ca3af] uppercase tracking-widest mb-4">PM-AJAY Livelihood Platform</p>
              <p className="text-[#4a5568] leading-relaxed mb-6">
                I will ask you about your background, skills, interests and goals.
                You can speak or tap your answers. This takes about <strong>8–10 minutes</strong>.
                Your answers build your personalised livelihood profile.
              </p>

              {/* Language selection */}
              <div className="mb-6">
                <p className="text-sm font-semibold text-[#1B3A6B] mb-3">Choose your assessment language:</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {ASSESSMENT_LANGS.map((l) => (
                    <button
                      key={l}
                      onClick={() => {
                        setAssessmentLang(l);
                        if (l.includes('Hindi') || l.includes('हिन्दी')) setLang('हिं');
                        else setLang('EN');
                      }}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all border ${
                        assessmentLang === l
                          ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]'
                          : 'bg-white text-[#4a5568] border-[#e2e8f0] hover:border-[#1B3A6B]'
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
                {assessmentLang !== 'English' && !assessmentLang.includes('Hindi') && (
                  <p className="text-xs text-[#9ca3af] mt-2 italic">
                    Full {assessmentLang.split('/')[0].trim()} translation in development — questions shown in English for now.
                  </p>
                )}
              </div>

              <div className="bg-[#f0f4fb] rounded-xl p-4 text-sm text-[#4a5568] mb-6 text-left">
                <p className="font-medium text-[#1B3A6B] mb-1">🔒 Your information is safe.</p>
                <p>Your responses are confidential and used only for livelihood recommendations. You can stop at any time and resume later.</p>
              </div>

              <button
                onClick={() => setStep(1)}
                className="w-full bg-[#1B3A6B] hover:bg-[#2a5298] text-white py-4 rounded-xl text-lg font-semibold transition-all flex items-center justify-center gap-3"
              >
                <span className="text-xl">🎙️</span>
                Begin Assessment in {assessmentLang.split('/')[0].trim()}
              </button>
            </div>

            <div className="flex gap-3 justify-center text-sm text-[#9ca3af]">
              <span>Also available via</span>
              <strong className="text-[#4a5568]">WhatsApp</strong>
              <span>·</span>
              <strong className="text-[#4a5568]">IVR (call)</strong>
              <span>·</span>
              <strong className="text-[#4a5568]">Kiosk</strong>
            </div>
          </div>
        ) : (
          /* Question screen */
          <div className="fade-in-up">
            {/* AI Assistant bubble */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#e2e8f0] mb-4">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#1B3A6B] flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow">
                  AI
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <div className="text-xs font-medium text-[#9ca3af]">PM-AJAY Livelihood Assistant</div>
                    <span className="text-[10px] bg-[#e8eef8] text-[#2a5298] px-2 py-0.5 rounded-full font-medium">
                      {hi ? 'हिन्दी' : 'English'}
                    </span>
                  </div>
                  {/* Question bubble */}
                  <div className="bg-[#f0f4fb] rounded-2xl rounded-tl-none px-4 py-3 mb-1">
                    <p className="text-[#1B3A6B] font-medium leading-relaxed">
                      {displayedQuestion}
                      {aiTyping && <span className="inline-block w-1 h-4 bg-[#1B3A6B] ml-0.5 animate-pulse" />}
                    </p>
                  </div>
                  {/* Secondary language translation */}
                  {!aiTyping && !hi && (
                    <p className="text-xs text-[#9ca3af] italic px-1">
                      {currentQ.hi}
                    </p>
                  )}
                </div>
              </div>

              {/* Voice input area */}
              {!aiTyping && (
                <div className="border-t border-[#e2e8f0] pt-4">
                  <div className="flex items-center gap-3 mb-1">
                    <button
                      onClick={isListening ? () => setIsListening(false) : startListening}
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-xl transition-all shadow-md flex-shrink-0 ${
                        isListening
                          ? 'bg-red-500 text-white scale-110'
                          : 'bg-[#FF9933] text-white hover:bg-[#e8851a]'
                      }`}
                      title={isListening ? 'Stop recording' : 'Start voice input'}
                    >
                      {isListening ? '⏹' : '🎙️'}
                    </button>
                    <div className="flex-1">
                      {isListening ? (
                        <div>
                          <div className="flex items-center gap-1 mb-1">
                            {Array.from({ length: 9 }).map((_, i) => (
                              <div
                                key={i}
                                className="wave-bar w-1 rounded-full bg-[#FF9933]"
                                style={{ height: `${[6, 12, 18, 24, 28, 24, 18, 12, 6][i]}px` }}
                              />
                            ))}
                            <span className="text-xs text-red-500 font-medium ml-2 animate-pulse">Listening...</span>
                          </div>
                        </div>
                      ) : transcript ? (
                        <div className="bg-[#f9fafb] border border-[#e2e8f0] rounded-lg px-3 py-2 text-sm text-[#4a5568]">
                          <span className="text-[10px] text-[#9ca3af] uppercase font-semibold block mb-0.5">Heard:</span>
                          {transcript}
                        </div>
                      ) : (
                        <p className="text-sm text-[#9ca3af]">
                          {currentQ.type === 'text'
                            ? 'Tap mic to speak, or type below'
                            : 'Tap mic to speak, or select an option below'}
                        </p>
                      )}
                    </div>
                    {/* Play/replay question */}
                    <button
                      className="w-9 h-9 rounded-full bg-[#e8eef8] hover:bg-[#d0daf0] flex items-center justify-center text-sm transition-colors flex-shrink-0"
                      title="Replay question"
                      onClick={() => {
                        const text = getQuestion(currentQ);
                        speakText(text, lang);
                        setAiTyping(true);
                        setDisplayedQuestion('');
                        let i = 0;
                        const interval = setInterval(() => {
                          i++;
                          setDisplayedQuestion(text.slice(0, i));
                          if (i >= text.length) { clearInterval(interval); setAiTyping(false); }
                        }, 20);
                      }}
                    >
                      🔊
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Text input (for text-type questions) */}
            {!aiTyping && currentQ.type === 'text' && (
              <div className="mb-4">
                <textarea
                  value={textInput}
                  onChange={e => setTextInput(e.target.value)}
                  placeholder={currentQ.placeholder}
                  rows={currentQ.id === 14 ? 3 : 1}
                  className="w-full border-2 border-[#e2e8f0] focus:border-[#1B3A6B] rounded-xl px-4 py-3 text-sm text-[#1a1a2e] focus:outline-none resize-none transition-colors"
                />
              </div>
            )}

            {/* Options (single select) */}
            {!aiTyping && currentQ.type === 'options' && (
              <div className="space-y-2.5 mb-4">
                <p className="text-xs font-semibold text-[#9ca3af] uppercase tracking-wider px-1">
                  {hi ? 'या नीचे अपना उत्तर चुनें:' : 'Or tap your answer:'}
                </p>
                {getOptions(currentQ).map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setSelectedOption(opt)}
                    className={`w-full text-left px-4 py-3.5 rounded-xl border-2 text-sm font-medium transition-all ${
                      selectedOption === opt
                        ? 'border-[#1B3A6B] bg-[#1B3A6B] text-white'
                        : 'border-[#e2e8f0] bg-white text-[#4a5568] hover:border-[#1B3A6B] hover:text-[#1B3A6B]'
                    }`}
                  >
                    <span className="mr-2 text-base">{selectedOption === opt ? '✓' : '○'}</span>
                    {opt}
                  </button>
                ))}
              </div>
            )}

            {/* Multiselect options */}
            {!aiTyping && currentQ.type === 'multiselect' && (
              <div className="mb-4">
                <p className="text-xs font-semibold text-[#9ca3af] uppercase tracking-wider px-1 mb-2.5">
                  {hi ? 'सभी सही उत्तर चुनें:' : 'Select all that apply:'}
                </p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {getOptions(currentQ).map((opt) => (
                    <button
                      key={opt}
                      onClick={() => toggleMulti(opt)}
                      className={`text-left px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all ${
                        selectedMulti.includes(opt)
                          ? 'border-[#1B3A6B] bg-[#1B3A6B] text-white'
                          : 'border-[#e2e8f0] bg-white text-[#4a5568] hover:border-[#1B3A6B] hover:text-[#1B3A6B]'
                      }`}
                    >
                      <span className="mr-1.5">{selectedMulti.includes(opt) ? '☑' : '☐'}</span>
                      {opt}
                    </button>
                  ))}
                </div>
                {selectedMulti.length > 0 && (
                  <p className="text-xs text-[#2a5298] mt-2 px-1 font-medium">
                    ✓ {selectedMulti.length} selected
                  </p>
                )}
              </div>
            )}

            {/* Navigation */}
            <div className="flex gap-3 mb-6">
              <button
                onClick={() => setStep(Math.max(0, step - 1))}
                className="flex-1 border border-[#e2e8f0] bg-white text-[#4a5568] py-3 rounded-xl text-sm font-medium hover:bg-[#f0f4fb] transition-colors"
              >
                ← Back
              </button>
              <button
                onClick={handleNext}
                disabled={!canProceed}
                className={`flex-[2] py-3 rounded-xl text-sm font-semibold transition-all ${
                  canProceed
                    ? 'bg-[#1B3A6B] hover:bg-[#2a5298] text-white'
                    : 'bg-[#e2e8f0] text-[#9ca3af] cursor-not-allowed'
                }`}
              >
                {step >= QUESTIONS.length ? '✓ Complete Assessment' : 'Next →'}
              </button>
            </div>

            {/* Previous answers summary */}
            {Object.keys(answers).length > 0 && (
              <div className="bg-white rounded-2xl p-4 border border-[#e2e8f0]">
                <p className="text-xs font-semibold text-[#9ca3af] uppercase tracking-wider mb-3">Your answers so far</p>
                <div className="space-y-1.5">
                  {Object.entries(answers).map(([field, val]) => (
                    <div key={field} className="flex items-start gap-2 text-sm">
                      <span className="text-[#FF9933] font-bold capitalize min-w-[80px] text-xs mt-0.5">{field.replace(/_/g, ' ')}:</span>
                      <span className="text-[#4a5568]">
                        {Array.isArray(val) ? val.join(', ') : val}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
