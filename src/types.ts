export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
}

export interface TerminalLine {
  id: string;
  type: "input" | "output" | "error" | "success" | "system";
  text: string;
}

export interface LabProject {
  id: string;
  title: string;
  language: "Python" | "SQL" | "C";
  description: string;
  codeSnippet: string;
  defaultInput: string;
  expectedOutput: string;
}

export interface Achievement {
  title: string;
  authority: string;
  year: string;
  description: string;
  badgeType: "rajyapuraskar" | "cm_shield" | "convenor";
}
