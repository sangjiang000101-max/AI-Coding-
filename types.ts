export type ViewState = 'home' | 'profile' | 'toast' | 'shield' | 'reflect';

export interface UserProfile {
  nickname: string;      // 游戏昵称
  realName: string;      // 真实姓名（用于病历）
  gender: 'male' | 'female';
  age: number;
  job: string;
  location: string;      // 所在地 (用于生成当地医院)
  relationshipStatus: 'single' | 'dating' | 'married' | 'parent' | 'divorced';
  partnerName: string;   // 伴侣昵称/姓名
  partnerAvatar?: string; // 伴侣/家人头像 (Base64)
  userAvatar?: string;    // 用户自己头像 (Base64)
  languageStyle: string; // 语言习惯
}

export interface ToastConfig {
  scenario: string;
  target: string;
  tone: string;
}

export interface ToastResponse {
  short: string;  
  medium: string; 
  long: string;   
}

export interface ExcuseConfig {
  opponent: string; 
  reason: string;   
}

export enum EvidenceType {
  GOUT = 'gout',         // 痛风
  ANTIBIOTICS = 'antibiotics', // 头孢
  PREGNANT = 'pregnant', // 备孕/怀孕
  PARTNER_CALL = 'partner_call', // 伴侣/父母查岗
  CHILD_CALL = 'child_call',     // 孩子查岗
  DRIVER = 'driver',     // 代驾
}

export interface ScriptItem {
  id: number;
  scenario: string;
  target: string;
  tone: string;
  content: string;
  tags: string[];
}

export interface LocationData {
  address: string;
  queueNumber: number;
  waitTime: number;
}