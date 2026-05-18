// 
// Especificación completa de lo que envia y espera recibir cada componente

// TIPOS BASE 
export interface User {
  id: string;
  email: string;
  nombre: string;
  apellidos: string;
  institucion: string;
  pais: string;
}

export interface Question {
  tipo_pregunta: string;
  pregunta: string;
  respuesta_correcta: string;
}

// EXAM GENERATOR 

/**
 * ExamGeneratorMockup - ENVÍA al backend
 */
export interface GenerateExamRequest {
  materia: string;
  tematica: string;
  cantidad_preguntas: number;
  tipo_preguntas: string;
  texto_contexto: string;
  archivos: File[];
}

/**
 * ExamGeneratorMockup - ESPERA recibir del backend
 */
export interface GenerateExamResponse {
  examen: Question[];
  titulo?: string;
}

/**
 * ExamGeneratorMockup - PASA al componente padre
 */
export interface GeneratedExamData {
  examen: Question[];
  titulo?: string;
  materia: string;
  tematica: string;
  cantidadPreguntas: number;
  tipoPreguntas: string;
}

//  EXAM PREVIEW 

/**
 * ExamPreviewMockup - ENVÍA al backend
 */
export interface SaveExamRequest {
  examen: Question[];
  titulo: string;
  profesor: string;
  fecha: string;
  cantidadPreguntas: number;
  estado: "guardado";
  materia?: string;
  tematica?: string;
}

/**
 * ExamPreviewMockup - ESPERA recibir del backend
 */
export interface SaveExamResponse {
  id: string;
  titulo: string;
  profesor: string;
  fecha: string;
  examen: Question[];
  estado: "guardado" | "publicado";
}

//  LOGIN MOCKUP 

/**
 * LoginMockup - ENVÍA al backend
 */
export interface LoginRequest {
  email: string;
  password: string;
  remember_me: boolean;
}

/**
 * LoginMockup - ESPERA recibir del backend
 */
export interface LoginResponse {
  token: string;
  user: User;
  message?: string;
}

// REGISTER 
/**
 * RegisterMockup - ENVÍA al backend
 */
export interface RegisterRequest {
  nombre: string;
  apellidos: string;
  email: string;
  institucion: string;
  pais: string;
  password: string;
}

/**
 * RegisterMockup - ESPERA recibir del backend
 */
export interface RegisterResponse {
  success: boolean;
  message: string;
  user?: User;
  error?: string;
}

// APP.TSX 

/**
 * App.tsx - ENVÍA al backend (cuando guarda examen)
 */
export interface AppSaveExamRequest {
  examen: Question[];
  titulo: string;
  profesor: string;
  fecha: string;
  cantidadPreguntas: number;
  estado: "guardado";
  materia?: string;
  tematica?: string;
  usuario_id: string;
  fechaCreacion: string;
}

/**
 * App.tsx - ESPERA recibir del backend
 */
export interface AppSaveExamResponse {
  id: string;
  titulo: string;
  // ...otros datos del examen guardado
}

// CONFIGURACIÓN API 
export const API_CONFIG = {
  BASE_URL: "http://localhost:8000/api" as const,
  ENDPOINTS: {
    LOGIN: "/auth/login" as const,
    REGISTER: "/register" as const,
    GENERATE_EXAM: "/exams/generate" as const,
    SAVE_EXAM: "/exams/save" as const
  }
} as const;

// CONSTANTES DE VALIDACIÓN 
export const VALIDATION = {
  EXAM: {
    MIN_QUESTIONS: 5 as const,
    MAX_QUESTIONS: 50 as const,
    ALLOWED_FILE_TYPES: ['.pdf', '.doc', '.docx', '.txt'] as const,
    MAX_FILE_SIZE: 10 * 1024 * 1024 // 10MB
  },
  AUTH: {
    PASSWORD_MIN_LENGTH: 8 as const
  }
} as const;