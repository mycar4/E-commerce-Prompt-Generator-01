
import React from 'react';
import { FormData } from '../types';
import ArrowRightIcon from './icons/ArrowRightIcon';
import ArrowLeftIcon from './icons/ArrowLeftIcon';


interface Props {
  formData: Pick<FormData, 'pgProvider' | 'pgInfo'>;
  updateFormData: (data: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const Step2Payment: React.FC<Props> = ({ formData, updateFormData, onNext, onBack }) => {
   const canProceed = formData.pgInfo.trim() !== '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (canProceed) {
      onNext();
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-700">Payment Gateway Details</h2>
      
      <div>
        <label htmlFor="pgProvider" className="block text-sm font-medium text-gray-700">
          Payment Gateway
        </label>
        <div className="mt-1">
          <input
            type="text"
            id="pgProvider"
            value={formData.pgProvider}
            readOnly
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-100 sm:text-sm cursor-not-allowed"
          />
        </div>
        <p className="mt-2 text-xs text-gray-500">Toss Payments is selected as the credit card payment provider.</p>
      </div>

      <div>
        <label htmlFor="pgInfo" className="block text-sm font-medium text-gray-700">
          PG Company & Integration Info
        </label>
        <div className="mt-1">
          <textarea
            id="pgInfo"
            rows={3}
            value={formData.pgInfo}
            onChange={(e) => updateFormData({ pgInfo: e.target.value })}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="e.g., Client Key, Customer Key, etc."
            required
          />
        </div>
        <p className="mt-2 text-xs text-gray-500">Please provide the necessary integration details from your PG provider.</p>
      </div>
      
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
          type="submit"
          disabled={!canProceed}
          className="inline-flex items-center px-6 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 disabled:cursor-not-allowed"
        >
          Next
          <ArrowRightIcon />
        </button>
      </div>
    </form>
  );
};

export default Step2Payment;
