
import React from 'react';
import { FormData } from '../types';
import ArrowRightIcon from './icons/ArrowRightIcon';

interface Props {
  formData: Pick<FormData, 'brandName' | 'productCategory'>;
  updateFormData: (data: Partial<FormData>) => void;
  onNext: () => void;
}

const Step1BrandInfo: React.FC<Props> = ({ formData, updateFormData, onNext }) => {
  const canProceed = formData.brandName.trim() !== '' && formData.productCategory.trim() !== '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (canProceed) {
      onNext();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-700">Let's start with the basics</h2>
      <div>
        <label htmlFor="brandName" className="block text-sm font-medium text-gray-700">
          Brand Name
        </label>
        <div className="mt-1">
          <input
            type="text"
            id="brandName"
            value={formData.brandName}
            onChange={(e) => updateFormData({ brandName: e.target.value })}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="e.g., Aurum & Co."
            required
          />
        </div>
        <p className="mt-2 text-xs text-gray-500">What is the name of your brand?</p>
      </div>

      <div>
        <label htmlFor="productCategory" className="block text-sm font-medium text-gray-700">
          Main Product Category
        </label>
        <div className="mt-1">
          <input
            type="text"
            id="productCategory"
            value={formData.productCategory}
            onChange={(e) => updateFormData({ productCategory: e.target.value })}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="e.g., Handcrafted Leather Goods"
            required
          />
        </div>
        <p className="mt-2 text-xs text-gray-500">What kind of products will you be selling?</p>
      </div>

      <div className="flex justify-end pt-4">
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

export default Step1BrandInfo;
