import React, { useEffect, useState, createContext, useContext } from 'react';
import { categories } from '../data/categories';
export interface GrievanceNote {
  id: string;
  text: string;
  author: string;
  date: string;
}
export interface UploadedFile {
  name: string;
  type: string;
  dataUrl: string;
}
export interface Grievance {
  id: string;
  trackingId: string;
  category: string;
  description: string;
  location: string;
  contact: string;
  status: 'pending' | 'in-progress' | 'resolved';
  date: string;
  language: string;
  anonymous: boolean;
  routedEntity: string;
  uploadedFiles: UploadedFile[];
  notes: GrievanceNote[];
  workerMessage?: string;
}
interface GrievanceContextType {
  grievances: Grievance[];
  submitGrievance: (
  data: Omit<
    Grievance,
    'id' |
    'trackingId' |
    'status' |
    'date' |
    'routedEntity' |
    'notes' |
    'workerMessage'>)

  => {
    trackingId: string;
  };
  getGrievance: (trackingId: string) => Grievance | undefined;
  getGrievanceById: (id: string) => Grievance | undefined;
  updateStatus: (id: string, status: Grievance['status']) => void;
  addNote: (id: string, text: string, author: string) => void;
  setWorkerMessage: (id: string, message: string) => void;
}
const GrievanceContext = createContext<GrievanceContextType | undefined>(
  undefined
);
const SEED_DATA: Grievance[] = [
{
  id: 'seed-1',
  trackingId: 'HAQ-10293',
  category: 'wage-theft',
  description:
  'कंस्ट्रक्शन कंपनी अल-बिना कॉन्ट्रैक्टिंग ने 3 महीने से सैलरी नहीं दी है। सुपरवाइज़र हर बार कहता है "अगले महीने इंशाल्लाह"। इस प्रोजेक्ट में 47 मज़दूर प्रभावित हैं।',
  location: 'NEOM Construction Site, Tabuk Province',
  contact: '+966 55 123 4567',
  status: 'pending',
  date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  language: 'hi',
  anonymous: false,
  routedEntity: 'Ministry of Labour',
  uploadedFiles: [
  {
    name: 'employment_contract.pdf',
    type: 'application/pdf',
    dataUrl: ''
  },
  {
    name: 'bank_statement_empty.jpg',
    type: 'image/jpeg',
    dataUrl: ''
  }],

  workerMessage:
  'Your case has been registered. Please bring your original employment contract and last 3 months of bank statements to the MOHRL office at Al Muroor Road on 15th. Ask for Case Officer Ahmed Al-Rashidi.',
  notes: [
  {
    id: 'n1',
    text: 'Case registered with MOHRL portal. Employer summoned for hearing on 15th.',
    author: 'Ministry of Labour',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  }]

},
{
  id: 'seed-2',
  trackingId: 'HAQ-48291',
  category: 'unsafe-work',
  description:
  'জেদ্দা টাওয়ার প্রকল্পের ৪০তম তলায় সেফটি হার্নেস ছাড়া কাজ করছি। হার্ড হ্যাট দেওয়া হয় না। গত মঙ্গলবার একজন শ্রমিক স্ক্যাফোল্ডিং থেকে পড়ে গেছে — কোম্পানি আমাদের রিপোর্ট না করতে বলেছে।',
  location: 'Jeddah Tower Project, Obhur District, Jeddah',
  contact: '',
  status: 'in-progress',
  date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  language: 'bn',
  anonymous: true,
  routedEntity: 'NGO',
  uploadedFiles: [
  {
    name: 'unsafe_scaffolding.jpg',
    type: 'image/jpeg',
    dataUrl: ''
  }],

  workerMessage:
  'We have filed a formal safety complaint on your behalf. A site inspection is being arranged. Please stay safe and do not inform your employer about this complaint. If you are in immediate danger, call 920000660.',
  notes: [
  {
    id: 'n2',
    text: 'Coordinated with Tamkeen for urgent site inspection request.',
    author: 'NGO',
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'n3',
    text: 'Filed formal complaint with OSHAD. Awaiting inspection date.',
    author: 'NGO',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  }]

},
{
  id: 'seed-3',
  trackingId: 'HAQ-92834',
  category: 'document-seizure',
  description:
  'Kafeel took my passport and iqama upon arrival at Riyadh airport 8 months ago. Refuses to return them. Cannot leave the country or change employer without documents.',
  location: 'Employer residence, Al Olaya District, Riyadh',
  contact: '+966 50 987 6543',
  status: 'resolved',
  date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  language: 'en',
  anonymous: false,
  routedEntity: 'Embassy',
  uploadedFiles: [
  {
    name: 'arrival_stamp_copy.jpg',
    type: 'image/jpeg',
    dataUrl: ''
  }],

  notes: [
  {
    id: 'n4',
    text: 'Embassy issued emergency travel document. Passport recovered through MOHRL intervention. Worker repatriated safely.',
    author: 'Embassy',
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  }]

},
{
  id: 'seed-4',
  trackingId: 'HAQ-19283',
  category: 'harassment',
  description:
  'Ang amo ko sa bahay ay araw-araw na nang-aabuso sa akin sa salita. Tinatakot niya akong kanselahin ang visa ko at ipadeport. Hindi ako pinapayagang lumabas ng bahay o gumamit ng telepono. 18 oras akong nagtatrabaho araw-araw nang walang day off.',
  location: 'Private villa, Al Hamra District, Riyadh',
  contact: '',
  status: 'pending',
  date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  language: 'tl',
  anonymous: true,
  routedEntity: 'NGO',
  uploadedFiles: [
  {
    name: 'voice_recording.mp3',
    type: 'audio/mpeg',
    dataUrl: ''
  }],

  notes: []
},
{
  id: 'seed-5',
  trackingId: 'HAQ-56473',
  category: 'housing-issues',
  description:
  'लीबर कीमप मیں ایک کمرے میں 22 مزدور رہ رہے ہیں۔ 48 ڈگری گرمی میں AC کام نہیں کر رہا۔ باتھ روم میں سیوریج بہہ رہا ہے۔ کچن میں کاکروچ ہیں۔ کمپنی اس رہائش کے لیے ماہانہ 500 ریال کاٹتی ہے۔',
  location: 'Worker Camp, 2nd Industrial City, Dammam',
  contact: '+966 53 333 4444',
  status: 'in-progress',
  date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  language: 'ur',
  anonymous: false,
  routedEntity: 'NGO',
  uploadedFiles: [
  {
    name: 'room_overcrowding.jpg',
    type: 'image/jpeg',
    dataUrl: ''
  },
  {
    name: 'broken_ac_unit.jpg',
    type: 'image/jpeg',
    dataUrl: ''
  }],

  notes: [
  {
    id: 'n5',
    text: 'Housing inspection requested from Dammam municipality. Photos documented and forwarded to MOHRL housing standards division.',
    author: 'NGO',
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
  }]

},
{
  id: 'seed-6',
  trackingId: 'HAQ-73625',
  category: 'wage-theft',
  description:
  'رمضان اور حج کے سیزن میں 6 ماہ تک ہر روز اوور ٹائم کام کیا۔ معاہدے میں 1,500 ریال ماہانہ لکھا ہے لیکن صرف 1,200 ریال ملتے ہیں۔ اوور ٹائم کی کوئی ادائیگی نہیں۔ کمپنی کہتی ہے "اوور ٹائم شامل ہے۔"',
  location: 'Al Madinah Hotel & Hospitality Services, Madinah',
  contact: '+966 54 111 2222',
  status: 'pending',
  date: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
  language: 'ur',
  anonymous: false,
  routedEntity: 'Ministry of Labour',
  uploadedFiles: [
  {
    name: 'salary_slip_discrepancy.pdf',
    type: 'application/pdf',
    dataUrl: ''
  }],

  notes: []
},
{
  id: 'seed-7',
  trackingId: 'HAQ-84736',
  category: 'other',
  description:
  'شركة ما جددت بطاقة التأمين الطبي من 4 أشهر. دفعت 3,200 ريال من جيبي لزيارة طوارئ في مستشفى الملك فهد. الشركة تخصم "رسوم تأمين" من الراتب بدون تغطية فعلية.',
  location: 'Company Office, Al Khobar',
  contact: '',
  status: 'resolved',
  date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  language: 'ar',
  anonymous: true,
  routedEntity: 'NGO',
  uploadedFiles: [
  {
    name: 'expired_insurance_card.jpg',
    type: 'image/jpeg',
    dataUrl: ''
  },
  {
    name: 'hospital_receipt.pdf',
    type: 'application/pdf',
    dataUrl: ''
  }],

  notes: [
  {
    id: 'n6',
    text: 'Reported to CCHI. Company fined and ordered to reinstate insurance for all employees. Worker reimbursed SAR 3,200 hospital costs.',
    author: 'NGO',
    date: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString()
  }]

},
{
  id: 'seed-8',
  trackingId: 'HAQ-31847',
  category: 'document-seizure',
  description:
  'रियादमा रहेको भर्ना एजेन्सीले १५ जना नेपाली कामदारको पासपोर्ट राखेको छ। एजेन्सीले पासपोर्ट फिर्ता गर्न प्रत्येकबाट ५,००० रियाल माग्छ। सफाई कम्पनीको भिसामा ल्याइएको तर निर्माण कार्यमा काम गराइएको।',
  location: 'Al Batha District, Riyadh',
  contact: '+966 56 789 0123',
  status: 'pending',
  date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  language: 'ne',
  anonymous: false,
  routedEntity: 'Embassy',
  uploadedFiles: [
  {
    name: 'group_complaint_letter.pdf',
    type: 'application/pdf',
    dataUrl: ''
  }],

  notes: [
  {
    id: 'n7',
    text: 'Nepali Embassy notified. Coordinating with MOHRL anti-trafficking unit for raid on agency.',
    author: 'Embassy',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  }]

},
{
  id: 'seed-9',
  trackingId: 'HAQ-67291',
  category: 'wage-theft',
  description:
  '7 साल काम करने के बाद एंड ऑफ सर्विस बेनिफिट्स नहीं दी गई। कंपनी ने बिना अकाउंट बुक के मेम्बरशिप खत्म कर के वापसी की टिकट भी भेज दी। लगभग 45,000 रियाल वाजबत बची है।',
  location: 'Saudi Oger Ltd (closed), Riyadh',
  contact: '+966 55 444 5555',
  status: 'in-progress',
  date: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
  language: 'ur',
  anonymous: false,
  routedEntity: 'Ministry of Labour',
  uploadedFiles: [
  {
    name: 'termination_letter.pdf',
    type: 'application/pdf',
    dataUrl: ''
  },
  {
    name: 'service_record.pdf',
    type: 'application/pdf',
    dataUrl: ''
  }],

  notes: [
  {
    id: 'n8',
    text: 'Case filed with Labor Court. Hearing scheduled. Worker connected with pro-bono legal aid through Musaned.',
    author: 'Ministry of Labour',
    date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
  }]

},
{
  id: 'seed-10',
  trackingId: 'HAQ-45102',
  category: 'harassment',
  description:
  'কাসিম প্রদেশের খামারের মালিক দুপুরের তাপ নিষেধাজ্ঞার সময় বিশ্রাম চাইলে শ্রমিকদের শারীরিকভাবে মারধর করে। তিনজন শ্রমিকের শরীরে ক্ষত এবং একজনের কব্জি ভেঙেছে। পুলিশে যেতে ভয় পাচ্ছি।',
  location: 'Agricultural Farm, Buraidah, Qassim Province',
  contact: '',
  status: 'pending',
  date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  language: 'bn',
  anonymous: true,
  routedEntity: 'NGO',
  uploadedFiles: [
  {
    name: 'bruise_photos.jpg',
    type: 'image/jpeg',
    dataUrl: ''
  }],

  notes: [
  {
    id: 'n9',
    text: 'Urgent case. Coordinating with Human Rights Commission for immediate intervention. Police report being filed on behalf of workers.',
    author: 'NGO',
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  }]

}];

export function GrievanceProvider({ children }: {children: React.ReactNode;}) {
  const [grievances, setGrievances] = useState<Grievance[]>([]);
  useEffect(() => {
    const saved = localStorage.getItem('haqqi-grievances');
    const dataVersion = localStorage.getItem('haqqi-data-version');
    const CURRENT_VERSION = '6';
    if (saved && dataVersion === CURRENT_VERSION) {
      const parsed: Grievance[] = JSON.parse(saved);
      const migrated = parsed.map((g) => ({
        ...g,
        notes: g.notes || [],
        uploadedFiles: (g.uploadedFiles || []).map((f: any) =>
        typeof f === 'string' ?
        {
          name: f,
          type: '',
          dataUrl: ''
        } :
        f
        )
      }));
      setGrievances(migrated);
    } else {
      setGrievances(SEED_DATA);
      localStorage.setItem('haqqi-grievances', JSON.stringify(SEED_DATA));
      localStorage.setItem('haqqi-data-version', CURRENT_VERSION);
    }
  }, []);
  const saveGrievances = (newGrievances: Grievance[]) => {
    setGrievances(newGrievances);
    localStorage.setItem('haqqi-grievances', JSON.stringify(newGrievances));
  };
  const submitGrievance = (
  data: Omit<
    Grievance,
    'id' |
    'trackingId' |
    'status' |
    'date' |
    'routedEntity' |
    'notes' |
    'workerMessage'>) =>

  {
    const id = Math.random().toString(36).substr(2, 9);
    const trackingId = `HAQ-${Math.floor(10000 + Math.random() * 90000)}`;
    const categoryObj = categories.find((c) => c.id === data.category);
    const routedEntity = categoryObj?.routedEntity || 'NGO';
    const newGrievance: Grievance = {
      ...data,
      id,
      trackingId,
      status: 'pending',
      date: new Date().toISOString(),
      routedEntity,
      notes: [],
      workerMessage: undefined
    };
    saveGrievances([newGrievance, ...grievances]);
    return {
      trackingId
    };
  };
  const getGrievance = (trackingId: string) => {
    return grievances.find((g) => g.trackingId === trackingId);
  };
  const getGrievanceById = (id: string) => {
    return grievances.find((g) => g.id === id);
  };
  const updateStatus = (id: string, status: Grievance['status']) => {
    const updated = grievances.map((g) =>
    g.id === id ?
    {
      ...g,
      status
    } :
    g
    );
    saveGrievances(updated);
  };
  const addNote = (id: string, text: string, author: string) => {
    const updated = grievances.map((g) =>
    g.id === id ?
    {
      ...g,
      notes: [
      ...g.notes,
      {
        id: Math.random().toString(36).substr(2, 9),
        text,
        author,
        date: new Date().toISOString()
      }]

    } :
    g
    );
    saveGrievances(updated);
  };
  const setWorkerMessage = (id: string, message: string) => {
    const updated = grievances.map((g) =>
    g.id === id ?
    {
      ...g,
      workerMessage: message
    } :
    g
    );
    saveGrievances(updated);
  };
  return (
    <GrievanceContext.Provider
      value={{
        grievances,
        submitGrievance,
        getGrievance,
        getGrievanceById,
        updateStatus,
        addNote,
        setWorkerMessage
      }}>
      
      {children}
    </GrievanceContext.Provider>);

}
export function useGrievance() {
  const context = useContext(GrievanceContext);
  if (context === undefined) {
    throw new Error('useGrievance must be used within a GrievanceProvider');
  }
  return context;
}