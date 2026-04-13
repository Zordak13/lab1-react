export type Gender = 'male' | 'female';

export type ActivityLevel = 'minimal' | 'low' | 'medium' | 'high' | 'veryHigh';

export interface FormData {
  gender: Gender;
  age: string;
  height: string;
  weight: string;
  activity: ActivityLevel;
}

export interface Errors {
  age: string;
  height: string;
  weight: string;
}

export interface Result {
  bmr: number;
  maintenance: number;
}