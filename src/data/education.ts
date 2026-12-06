export type Degree = {
  degree: string
  field: string
  school: string
  start: string
  end: string
  details?: string
}

export type Language = {
  name: string
  level: string
}

export const education: Degree[] = [
  {
    degree: "Master's Degree",
    field: 'Cyber Security',
    school: 'Tallinn University of Technology / University of Tartu',
    start: '2015',
    end: '2017',
  },
  {
    degree: "Bachelor's Degree",
    field: 'Business Administration',
    school: 'Ivane Javakhishvili Tbilisi State University',
    start: '2010',
    end: '2014',
    details: 'Speciality: Financing · Minor: Economics',
  },
]

export const languages: Language[] = [
  { name: 'Georgian', level: 'Native' },
  { name: 'English', level: 'Full professional proficiency' },
  { name: 'Russian', level: 'Professional proficiency' },
]
