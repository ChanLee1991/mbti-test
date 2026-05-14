export interface Question {
  id: number
  dimension: 'EI' | 'SN' | 'TF' | 'JP'
  text: string
  optionA: string
  letterA: 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P'
  optionB: string
  letterB: 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P'
}

export interface MBTIResult {
  type: string
  name: string
  tagline: string
  desc: string
  role: string
  reminder: string
  image: string
}
