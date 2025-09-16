
import React from 'react';
import { FormData, StyleGuide } from '../types';
import SparklesIcon from './icons/SparklesIcon';
import ArrowRightIcon from './icons/ArrowRightIcon';
import ArrowLeftIcon from './icons/ArrowLeftIcon';

interface Props {
  formData: Pick<FormData, 'referenceUrl' | 'styleGuide'>;
  updateFormData: (data: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
  onAnalyze: () => void;
  onSuggest: () => void;
  isLoading: boolean;
  error: string | null;
}

const StyleGuideDisplay: React.FC<{ styleGuide: StyleGuide }> = ({ styleGuide }) => (
  <div className="mt-6 p-4 border border-green-200 bg-green-50 rounded-lg animate-fade-in">
    <h4 className="font-semibold text-lg text-green-800">Generated Style Guide</h4>
    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
      <div>
        <h5 className="font-medium text-gray-700">Colors</h5>
        <div className="flex flex-wrap gap-2 mt-2">
          {Object.entries(styleGuide.colors).map(([name, value]) => (
            <div key={name} className="flex items-center space-x-2">
              <div className="w-5 h-5 rounded-full border border-gray-300" style={{ backgroundColor: value }}></div>
              <span className="capitalize text-xs">{name}</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h5 className="font-medium text-gray-700">Typography</h5>
        <p className="text-gray-600 mt-2"><b>Headings:</b> {styleGuide.fonts.heading}</p>
        <p className="text-gray-600"><b>Body:</b> {styleGuide.fonts.body}</p>
      </div>
      <div className="md:col-span-2">
        <h5 className="font-medium text-gray-700">Design Principles</h5>
        <ul className="list-disc list-inside text-gray-600 mt-2">
          {styleGuide.design.map((principle, index) => <li key={index}>{principle}</li>)}
        </ul>
      </div>
    </div>
  </div>
);

const Step3Style: React.FC<Props> = ({ formData, updateFormData, onNext, onBack, onAnalyze, onSuggest, isLoading, error }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-700">Define Your Visual Style</h2>
      
      <div>
        <label htmlFor="referenceUrl" className="block text-sm font-medium text-gray-700">
          Reference Website URL (Optional)
        </label>
        <div className="mt-1 flex rounded-md shadow-sm">
          <input
            type="url"
            id="referenceUrl"
            value={formData.referenceUrl}
            onChange={(e) => updateFormData({ referenceUrl: e.target.value })}
            className="flex-1 block w-full min-w-0 rounded-none rounded-l-md px-3 py-2 border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="https://example.com"
          />
          <button
            type="button"
            onClick={onAnalyze}
            disabled={isLoading || !formData.referenceUrl}
            className="inline-flex items-center px-4 py-2 border border-l-0 border-gray-300 rounded-r-md bg-gray-50 text-sm font-medium text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-gray-200 disabled:cursor-wait"
          >
            Analyze
          </button>
        </div>
        <p className="mt-2 text-xs text-gray-500">Provide a link to a website you like, and we'll analyze its style.</p>
      </div>

      <div className="relative">
        <div className="absolute inset-0 flex items-center" aria-hidden="true">
          <div className="w-full border-t border-gray-300" />
        </div>
        <div className="relative flex justify-center">
          <span className="px-2 bg-white text-sm text-gray-500">OR</span>
        </div>
      </div>
      
      <div className="text-center">
        <button
          type="button"
          onClick={onSuggest}
          disabled={isLoading}
          className="inline-flex items-center px-6 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-green-300 disabled:cursor-wait"
        >
          <SparklesIcon />
          Suggest a Style For Me
        </button>
         <p className="mt-2 text-xs text-gray-500">Let our AI suggest a style based on your product category.</p>
      </div>

      {isLoading && <div className="text-center p-4">Loading style guide...</div>}
      {error && <div className="text-center p-4 text-red-600 bg-red-50 rounded-md">{error}</div>}
      {formData.styleGuide && !isLoading && <StyleGuideDisplay styleGuide={formData.styleGuide} />}

      <div className="flex justify-between pt-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center px-6 py-2 border border-gray-300 text-base font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <ArrowLeftIcon />
          Back
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={!formData.styleGuide}
          className="inline-flex items-center px-6 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 disabled:cursor-not-allowed"
        >
          Next
          <ArrowRightIcon />
        </button>
      </div>
    </div>
  );
};

export default Step3Style;
