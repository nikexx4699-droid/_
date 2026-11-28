export type ServiceIconKey =
  | 'activity'
  | 'clock'
  | 'moon'
  | 'heartPulse'
  | 'microscope'
  | 'shieldCheck'
  | 'messageCircleHeart'
  | 'stethoscope';

export interface ConsultationService {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  icon: ServiceIconKey;
  overview: string;
  whatConsultationCovers: string[];
  confidentialityNote: string;
}

export const CLINIC_SERVICES: ConsultationService[] = [
  {
    id: 'erectile-dysfunction',
    index: '01.',
    title: 'Erectile Dysfunction Consultation',
    shortDescription:
      'Confidential medical evaluation of persistent difficulty achieving or maintaining an erection, exploring physical and psychological factors.',
    icon: 'activity',
    overview:
      'Difficulty with erections can stem from vascular health, metabolic conditions, hormonal balance, medication side effects, stress, or performance anxiety. A structured medical consultation helps identify contributing factors calmly and privately.',
    whatConsultationCovers: [
      'Review of medical history, daily habits, sleep, and stress levels',
      'Assessment of general health indicators and relevant blood or hormone screenings if needed',
      'Evidence-informed guidance tailored to your individual health profile',
    ],
    confidentialityNote:
      'Discussed one-on-one with complete privacy and zero judgment.',
  },
  {
    id: 'premature-ejaculation',
    index: '02.',
    title: 'Premature Ejaculation Consultation',
    shortDescription:
      'Structured clinical guidance for concerns related to ejaculatory timing, performance anxiety, and sexual confidence.',
    icon: 'clock',
    overview:
      'Concerns about ejaculatory control are common and frequently intertwined with heightened anxiety or sensitivity patterns. Consultation focuses on understanding whether the concern is lifelong or acquired and discussing practical clinical management.',
    whatConsultationCovers: [
      'Private discussion of symptom timeline and triggering situations',
      'Evaluation of contributing physical or psychological factors',
      'Personalized behavioural and medical guidance as clinically appropriate',
    ],
    confidentialityNote:
      'All consultations are conducted respectfully in a private clinical setting.',
  },
  {
    id: 'nightfall-concerns',
    index: '03.',
    title: 'Nightfall Concerns',
    shortDescription:
      'Clear, scientific medical education and reassurance addressing nocturnal emissions, myths, and related anxiety.',
    icon: 'moon',
    overview:
      'Nocturnal emissions (nightfall) are often surrounded by misinformation that causes unnecessary worry and distress. Medical consultation separates clinical facts from myths and addresses any genuine underlying discomfort.',
    whatConsultationCovers: [
      'Clear explanation of normal male reproductive physiology',
      'Distinguishing typical physiological events from symptoms needing medical attention',
      'Guidance to relieve anxiety, fatigue misconceptions, and sleep concerns',
    ],
    confidentialityNote:
      'Open, reassuring conversation free of stigma or pressure.',
  },
  {
    id: 'low-sexual-desire',
    index: '04.',
    title: 'Low Sexual Desire (Libido)',
    shortDescription:
      'Thoughtful clinical assessment of reduced sexual interest, considering hormonal health, fatigue, stress, and overall wellbeing.',
    icon: 'heartPulse',
    overview:
      'A noticeable decline in sexual desire can be linked to chronic stress, poor sleep, nutritional gaps, relationship strain, or endocrine changes. Identifying the root contributors allows for sensible, individualized medical guidance.',
    whatConsultationCovers: [
      'Comprehensive discussion of energy levels, mood, and daily workload',
      'Screening recommendations for relevant metabolic or hormonal parameters where indicated',
      'Practical lifestyle and medical support options',
    ],
    confidentialityNote:
      'Your concerns are heard carefully and kept strictly confidential.',
  },
  {
    id: 'male-fertility',
    index: '05.',
    title: 'Male Fertility Consultation',
    shortDescription:
      'Supportive reproductive health evaluation and guidance for men and couples planning a family or navigating fertility questions.',
    icon: 'shieldCheck',
    overview:
      'Male reproductive factors play an important role in conception. An early, methodical consultation helps clarify reproductive health status, review previous test reports, and outline sensible next clinical steps.',
    whatConsultationCovers: [
      'Review of reproductive history, lifestyle exposures, and prior medical reports',
      'Guidance on appropriate diagnostic evaluations and interpretation',
      'Supportive counselling on modifiable health habits and clinical care pathways',
    ],
    confidentialityNote:
      'Respectful support for individuals and couples in strict confidence.',
  },
  {
    id: 'sperm-health-count',
    index: '06.',
    title: 'Sperm Health and Count Concerns',
    shortDescription:
      'Objective medical review of semen analysis parameters, motility, and lifestyle factors affecting male reproductive wellness.',
    icon: 'microscope',
    overview:
      'Variations in sperm count, motility, or morphology can depend on recent illness, heat exposure, smoking, nutrition, or underlying medical factors. A physician-led review ensures laboratory findings are interpreted accurately.',
    whatConsultationCovers: [
      'Detailed explanation of semen analysis reports in plain language',
      'Identification of reversible lifestyle or environmental contributors',
      'Structured medical guidance and follow-up planning',
    ],
    confidentialityNote:
      'Clear, factual guidance without alarmist claims or unnecessary procedures.',
  },
  {
    id: 'sexual-health-counselling',
    index: '07.',
    title: 'Sexual Health Counselling',
    shortDescription:
      'Private, empathetic clinical counselling for sexual anxiety, relationship communication, pre-marital questions, and confidence.',
    icon: 'messageCircleHeart',
    overview:
      'Many sexual health challenges are closely connected to apprehension, misinformation, or unspoken questions before or during marriage. Confidential counselling offers a safe space to ask honest questions and receive accurate medical clarity.',
    whatConsultationCovers: [
      'One-on-one confidential discussion of personal questions and concerns',
      'Addressing performance anxiety and unhelpful misconceptions',
      'Practical guidance for healthy communication and confidence',
    ],
    confidentialityNote:
      'Judgment-free listening with complete respect for personal privacy.',
  },
  {
    id: 'general-mens-wellness',
    index: '08.',
    title: "General Men's Wellness",
    shortDescription:
      'Preventive medical guidance covering vitality, metabolic health, stress management, sleep hygiene, and long-term male wellbeing.',
    icon: 'stethoscope',
    overview:
      'Sexual and reproductive health are closely linked to cardiovascular fitness, metabolic balance, and daily habits. General men’s wellness consultations support proactive preventive care and sustainable health routines.',
    whatConsultationCovers: [
      'Review of overall physical health, stamina, nutrition, and sleep patterns',
      'Preventive health screening guidance appropriate to age and history',
      'Actionable daily wellness habits aligned with your medical needs',
    ],
    confidentialityNote:
      'Patient-centered care focused on clarity, dignity, and long-term health.',
  },
];
