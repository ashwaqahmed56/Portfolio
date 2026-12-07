import type { ProjectCategory, ProjectItem } from '../data/portfolioData';

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

const SKILL_TECH_MAP: Record<string, string[]> = {
  python: [
    'Python',
    'Flask',
    'PyTorch',
    'OpenCV',
    'NumPy',
    'Pandas',
    'Joblib',
    'yt-dlp',
    'Desktop App',
    'Desktop UI',
    'Automation',
  ],
  frontend: [
    'JavaScript',
    'TypeScript',
    'Tauri 2',
    'HTML5',
    'CSS3',
    'Flexbox',
    'Responsive',
    'Chrome Extension',
    'Web App',
  ],
  'ai-workflows': ['Python', 'TypeScript', 'Flask', 'Tauri 2', 'Automation'],
  sql: ['Python', 'Pandas', 'Flask', 'CSV / Spreadsheet Reporting'],
  testing: [
    'Flask',
    'REST API',
    'JavaScript',
    'Python',
    'Automated Tests',
  ],
  tools: [
    'Joblib',
    'MV3 Extension',
    'Chrome Extension',
    'Windows .exe',
    'Android APK',
    'WebSockets',
  ],
};

export function getSkillRelatedProjects(
  skillId: string,
  projects: ProjectItem[]
): ProjectItem[] {
  const matchTokens = SKILL_TECH_MAP[skillId];
  if (!matchTokens || matchTokens.length === 0) {
    return [];
  }
  const normalized = new Set(matchTokens.map((t) => t.toLowerCase()));
  return projects.filter((project) =>
    project.technologies.some((tech) => normalized.has(tech.toLowerCase()))
  );
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(
  values: ContactFormValues
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please enter a brief subject line.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface EmailDraftParams {
  to: string;
  subject?: string;
  body?: string;
}

export function buildGmailComposeUrl({
  to,
  subject = '',
  body = '',
}: EmailDraftParams): string {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: to.trim(),
  });
  if (subject.trim()) {
    params.set('su', subject.trim());
  }
  if (body.trim()) {
    params.set('body', body.trim());
  }
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function buildMailtoUrl({
  to,
  subject = '',
  body = '',
}: EmailDraftParams): string {
  const queryParts: string[] = [];
  if (subject.trim()) {
    queryParts.push(`subject=${encodeURIComponent(subject.trim())}`);
  }
  if (body.trim()) {
    queryParts.push(`body=${encodeURIComponent(body.trim())}`);
  }
  return queryParts.length > 0
    ? `mailto:${to.trim()}?${queryParts.join('&')}`
    : `mailto:${to.trim()}`;
}

const WHATSAPP_COUNTRY_AND_NUMBER = ['91', '99800', '99781'].join('');

export function buildWhatsAppUrl(
  message = 'Hi Ashwaq, I came across your portfolio and would like to connect.'
): string {
  return `https://wa.me/${WHATSAPP_COUNTRY_AND_NUMBER}?text=${encodeURIComponent(message)}`;
}

export type CalculatorOperator = '+' | '-' | '×' | '÷';

export interface CalculatorState {
  display: string;
  previousValue: number | null;
  operator: CalculatorOperator | null;
  waitingForOperand: boolean;
  expression: string;
}

export const INITIAL_CALCULATOR_STATE: CalculatorState = {
  display: '0',
  previousValue: null,
  operator: null,
  waitingForOperand: false,
  expression: '',
};

function formatNumericResult(value: number): string {
  if (!Number.isFinite(value)) {
    return 'Error';
  }
  const rounded = Math.round(value * 1e10) / 1e10;
  return String(rounded);
}

function computeBinary(
  left: number,
  right: number,
  operator: CalculatorOperator
): number {
  switch (operator) {
    case '+':
      return left + right;
    case '-':
      return left - right;
    case '×':
      return left * right;
    case '÷':
      return right === 0 ? Number.NaN : left / right;
  }
}

export function applyCalculatorInput(
  state: CalculatorState,
  input: string
): CalculatorState {
  if (input === 'C') {
    return { ...INITIAL_CALCULATOR_STATE };
  }

  if (state.display === 'Error' && input !== 'C') {
    return applyCalculatorInput({ ...INITIAL_CALCULATOR_STATE }, input);
  }

  if (input === '⌫') {
    if (state.waitingForOperand) {
      return state;
    }
    const nextDisplay =
      state.display.length > 1 ? state.display.slice(0, -1) : '0';
    return { ...state, display: nextDisplay };
  }

  if (input === '±') {
    if (state.display === '0') {
      return state;
    }
    const inverted = state.display.startsWith('-')
      ? state.display.slice(1)
      : `-${state.display}`;
    return { ...state, display: inverted };
  }

  if (input === '.') {
    if (state.waitingForOperand) {
      return { ...state, display: '0.', waitingForOperand: false };
    }
    if (state.display.includes('.')) {
      return state;
    }
    return { ...state, display: `${state.display}.` };
  }

  if (/^[0-9]$/.test(input)) {
    if (state.waitingForOperand) {
      return {
        ...state,
        display: input,
        waitingForOperand: false,
      };
    }
    const nextDisplay =
      state.display === '0' ? input : `${state.display}${input}`;
    return { ...state, display: nextDisplay.slice(0, 14) };
  }

  if (input === '+' || input === '-' || input === '×' || input === '÷') {
    const currentValue = parseFloat(state.display);
    if (state.previousValue !== null && state.operator && !state.waitingForOperand) {
      const result = computeBinary(state.previousValue, currentValue, state.operator);
      const formatted = formatNumericResult(result);
      if (formatted === 'Error') {
        return {
          display: 'Error',
          previousValue: null,
          operator: null,
          waitingForOperand: true,
          expression: 'Cannot divide by zero',
        };
      }
      return {
        display: formatted,
        previousValue: parseFloat(formatted),
        operator: input,
        waitingForOperand: true,
        expression: `${formatted} ${input}`,
      };
    }

    return {
      ...state,
      previousValue: currentValue,
      operator: input,
      waitingForOperand: true,
      expression: `${state.display} ${input}`,
    };
  }

  if (input === '=') {
    if (state.previousValue === null || !state.operator) {
      return state;
    }
    const currentValue = parseFloat(state.display);
    const result = computeBinary(state.previousValue, currentValue, state.operator);
    const formatted = formatNumericResult(result);
    if (formatted === 'Error') {
      return {
        display: 'Error',
        previousValue: null,
        operator: null,
        waitingForOperand: true,
        expression: 'Cannot divide by zero',
      };
    }
    return {
      display: formatted,
      previousValue: null,
      operator: null,
      waitingForOperand: true,
      expression: `${state.previousValue} ${state.operator} ${currentValue} =`,
    };
  }

  return state;
}

export interface MlPipelineSample {
  id: 'vision' | 'audio' | 'tabular';
  label: string;
  stack: string;
  serializer: string;
  inputSummary: string;
  stages: {
    name: string;
    detail: string;
    durationMs: number;
  }[];
  predictions: {
    label: string;
    confidence: number;
  }[];
}

export const ML_PIPELINE_SAMPLES: MlPipelineSample[] = [
  {
    id: 'vision',
    label: 'OpenCV Frame Classifier',
    stack: 'Flask · PyTorch · OpenCV',
    serializer: 'PyTorch state_dict + Joblib scaler',
    inputSummary: 'RGB Frame (640×360) → Grayscale Resize (224×224) → Tensor',
    stages: [
      { name: '01. Frame Preprocessing', detail: 'OpenCV bilateral denoise & normalization', durationMs: 14 },
      { name: '02. Artifact Load', detail: 'Cached PyTorch weights & Joblib label encoder', durationMs: 6 },
      { name: '03. Flask JSON Inference', detail: 'POST /api/predict returning top-3 logits', durationMs: 28 },
    ],
    predictions: [
      { label: 'Authorized Broadcast Frame', confidence: 94.2 },
      { label: 'Overlay Watermark Match', confidence: 4.5 },
      { label: 'Low-Confidence Stream', confidence: 1.3 },
    ],
  },
  {
    id: 'audio',
    label: 'Librosa Spectral Classifier',
    stack: 'Flask · Librosa · NumPy',
    serializer: 'Pickle pipeline (.pkl)',
    inputSummary: '16kHz PCM Audio → 40 MFCC Spectral Coefficients',
    stages: [
      { name: '01. Spectral Extraction', detail: 'Librosa MFCC + zero-crossing rate vectors', durationMs: 22 },
      { name: '02. Pickle Deserialization', detail: 'Loaded classifier artifact from memory pool', durationMs: 4 },
      { name: '03. API Contract Output', detail: 'Validated JSON payload verified via Postman', durationMs: 19 },
    ],
    predictions: [
      { label: 'Live Commentary Segment', confidence: 91.6 },
      { label: 'Ambient Stadium Audio', confidence: 6.8 },
      { label: 'Studio Intro Jingle', confidence: 1.6 },
    ],
  },
  {
    id: 'tabular',
    label: 'Pandas Risk Predictor',
    stack: 'Flask · Pandas · Joblib',
    serializer: 'Joblib compressed model (.joblib)',
    inputSummary: '12 Domain Signals → Pandas DataFrame → StandardScaler',
    stages: [
      { name: '01. Feature Engineering', detail: 'Pandas missing-value imputation & encoding', durationMs: 9 },
      { name: '02. Joblib Scoring', detail: 'Vectorized NumPy probability evaluation', durationMs: 5 },
      { name: '03. Response Serialization', detail: 'Structured risk tier returned to web client', durationMs: 12 },
    ],
    predictions: [
      { label: 'High Priority Escalation', confidence: 88.4 },
      { label: 'Manual Review Queue', confidence: 9.1 },
      { label: 'Compliant Source', confidence: 2.5 },
    ],
  },
];

export function getMlSampleById(id: MlPipelineSample['id']): MlPipelineSample {
  return ML_PIPELINE_SAMPLES.find((s) => s.id === id) ?? ML_PIPELINE_SAMPLES[0];
}
