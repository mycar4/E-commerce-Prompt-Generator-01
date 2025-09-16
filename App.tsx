
import React, { useState, useCallback } from 'react';
import { FormData, StyleGuide, AppStep } from './types';
import { analyzeWebsiteStyle, suggestStyleForCategory } from './services/geminiService';
import StepIndicator from './components/StepIndicator';
import Step1BrandInfo from './components/Step1BrandInfo';
import Step2Payment from './components/Step2Payment';
import Step3Style from './components/Step3Style';
import Step4Result from './components/Step4Result';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<AppStep>(AppStep.BRAND_INFO);
  const [formData, setFormData] = useState<FormData>({
    brandName: '',
    productCategory: '',
    pgProvider: 'Toss Payments',
    pgInfo: '',
    referenceUrl: '',
    styleGuide: null,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleNext = () => {
    setCurrentStep(prev => Math.min(prev + 1, Object.keys(AppStep).length / 2));
  };

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };
  
  const updateFormData = (data: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const handleAnalyzeStyle = useCallback(async () => {
    if (!formData.referenceUrl) {
      setError("Please enter a reference website URL.");
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const styleGuide = await analyzeWebsiteStyle(formData.referenceUrl);
      updateFormData({ styleGuide });
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred during analysis.");
      updateFormData({ styleGuide: null });
    } finally {
      setIsLoading(false);
    }
  }, [formData.referenceUrl]);

  const handleSuggestStyle = useCallback(async () => {
    if (!formData.productCategory) {
      setError("Please enter a product category for style suggestions.");
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const styleGuide = await suggestStyleForCategory(formData.productCategory);
      updateFormData({ styleGuide });
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred while suggesting a style.");
      updateFormData({ styleGuide: null });
    } finally {
      setIsLoading(false);
    }
  }, [formData.productCategory]);


  const renderStep = () => {
    switch (currentStep) {
      case AppStep.BRAND_INFO:
        return <Step1BrandInfo formData={formData} updateFormData={updateFormData} onNext={handleNext} />;
      case AppStep.PAYMENT:
        return <Step2Payment formData={formData} updateFormData={updateFormData} onNext={handleNext} onBack={handleBack} />;
      case AppStep.STYLE:
        return (
          <Step3Style
            formData={formData}
            updateFormData={updateFormData}
            onNext={handleNext}
            onBack={handleBack}
            onAnalyze={handleAnalyzeStyle}
            onSuggest={handleSuggestStyle}
            isLoading={isLoading}
            error={error}
          />
        );
      case AppStep.RESULT:
        return <Step4Result formData={formData} onBack={handleBack} />;
      default:
        return <div>Unknown Step</div>;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50 font-sans">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">E-commerce Prompt Generator</h1>
          <p className="text-lg text-gray-600 mt-2">Create the perfect brief for your VibeCoding project.</p>
        </header>

        <div className="bg-white rounded-xl shadow-2xl p-8 border border-gray-200">
          <StepIndicator currentStep={currentStep} />
          <div className="mt-8">
            {renderStep()}
          </div>
        </div>
        <footer className="text-center mt-8 text-gray-500 text-sm">
          <p>Generated prompts are optimized for AI-powered development with VibeCoding.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
