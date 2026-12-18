import React, { createContext, useContext, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

// O diagnóstico deixou de ser um modal: "openModal" agora leva à página /diagnostico.
// O nome ficou para não mexer nos botões que já o chamam.
interface DiagnosticModalContextType {
  openModal: (segment?: string) => void;
}

const DiagnosticModalContext = createContext<DiagnosticModalContextType | undefined>(undefined);

export const DiagnosticModalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const openModal = () => navigate('/diagnostico');

  return <DiagnosticModalContext.Provider value={{ openModal }}>{children}</DiagnosticModalContext.Provider>;
};

export const useDiagnosticModal = (): DiagnosticModalContextType => {
  const context = useContext(DiagnosticModalContext);
  if (!context) {
    throw new Error('useDiagnosticModal must be used within a DiagnosticModalProvider');
  }
  return context;
};
