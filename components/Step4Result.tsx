import React from 'react';
import { FormData } from '../types';
import { useClipboard } from '../hooks/useClipboard';
import ClipboardIcon from './icons/ClipboardIcon';
import ArrowLeftIcon from './icons/ArrowLeftIcon';

interface Props {
  formData: FormData;
  onBack: () => void;
}

const generatePrompts = (formData: FormData) => {
  const styleGuideSection = formData.styleGuide ? `
**3. 디자인 및 스타일 가이드**
- **색상 팔레트:**
  - Primary: ${formData.styleGuide.colors.primary}
  - Secondary: ${formData.styleGuide.colors.secondary}
  - Background: ${formData.styleGuide.colors.background}
  - Text: ${formData.styleGuide.colors.text}
  - Accent: ${formData.styleGuide.colors.accent}
- **타이포그래피:**
  - 헤딩 폰트: ${formData.styleGuide.fonts.heading}
  - 본문 폰트: ${formData.styleGuide.fonts.body}
- **디자인 원칙:**
${formData.styleGuide.design.map(d => `  - ${d}`).join('\n')}
` : `
**3. 디자인 및 스타일 가이드**
- (스타일 가이드가 지정되지 않았습니다. 브랜드에 가장 적합한 모던하고 세련된 디자인을 제안해주세요.)
`;

  const koreanPrompt = `
안녕하세요, 바이브코딩.

이커머스 쇼핑몰 랜딩 페이지 제작을 요청합니다. 아래 명세를 따라 개발해주세요.

**1. 기본 정보**
- **브랜드명:** ${formData.brandName}
- **주요 판매 제품:** ${formData.productCategory}

**2. 필수 기능**
- **쇼핑 기능:**
  - 제품 리스팅 페이지 (전체 상품 보기)
  - 제품 상세 페이지 (PDP)
  - 장바구니 기능
- **결제 프로세스:**
  - 장바구니에서 '결제하기' 클릭 시, 주문자 정보(성명, 연락처, 이메일, 주소) 입력 페이지로 이동
  - **주소 입력:** 다음 우편번호 찾기 API를 연동하여 우편번호 검색 시 주소가 자동 입력되도록 구현. (가이드: https://postcode.map.daum.net/guide#usage)
  - **결제 수단:**
    - **신용카드 결제:** Toss Payments 연동. (PG사 정보: ${formData.pgProvider}, 연동 정보: ${formData.pgInfo})
    - **무통장 입금**
- **브랜드 페이지:**
  - 브랜드 철학과 스토리를 소개하는 '브랜드 스토리' 섹션
  - 제품의 소재, 제조 과정, 품질에 대한 노력을 설명하는 '제조 과정' 섹션
  - 고객 문의를 위한 연락처 정보 (Contact) 페이지 또는 푸터 섹션
${styleGuideSection}
**4. 기술 스택**
- React, TypeScript, Tailwind CSS를 사용한 모던 프론트엔드 스택으로 구현해주세요.

위 요구사항에 맞춰 기능적이고 심미적으로 뛰어난 웹사이트를 제작해주시기 바랍니다. 감사합니다.
  `.trim();

  const styleGuideSectionEn = formData.styleGuide ? `
**3. Design and Style Guide**
- **Color Palette:**
  - Primary: ${formData.styleGuide.colors.primary}
  - Secondary: ${formData.styleGuide.colors.secondary}
  - Background: ${formData.styleGuide.colors.background}
  // FIX: Corrected typo from styleGudide to styleGuide
  - Text: ${formData.styleGuide.colors.text}
  - Accent: ${formData.styleGuide.colors.accent}
- **Typography:**
  - Heading Font: ${formData.styleGuide.fonts.heading}
  - Body Font: ${formData.styleGuide.fonts.body}
- **Design Principles:**
${formData.styleGuide.design.map(d => `  - ${d}`).join('\n')}
` : `
**3. Design and Style Guide**
- (No style guide was specified. Please propose a modern, sophisticated design that best fits the brand.)
`;

  const englishPrompt = `
Hello VibeCoding,

I would like to request the creation of an e-commerce website. Please develop it according to the specifications below.

**1. Basic Information**
- **Brand Name:** ${formData.brandName}
- **Main Product Category:** ${formData.productCategory}

**2. Required Features**
- **Shopping Functionality:**
  - Product Listing Page (view all products)
  - Product Detail Page (PDP)
  - Shopping Cart functionality
- **Checkout Process:**
  - After clicking 'Checkout' from the cart, navigate to a page to collect customer information (Full Name, Phone Number, Email, Address).
  - **Address Input:** Implement the Daum Postcode API for address search and auto-fill. (Guide: https://postcode.map.daum.net/guide#usage)
  - **Payment Methods:**
    - **Credit Card:** Integrate with Toss Payments. (PG Provider: ${formData.pgProvider}, Integration Info: ${formData.pgInfo})
    - **Bank Transfer**
- **Brand Pages/Sections:**
  - 'Brand Story' section to introduce the brand's philosophy and history.
  - 'Our Process' section detailing material sourcing, manufacturing process, and commitment to quality.
  - A Contact page or footer section with customer service information.
${styleGuideSectionEn}
**4. Tech Stack**
- Please implement this using a modern frontend stack: React, TypeScript, and Tailwind CSS.

Please build a functional and aesthetically pleasing website based on these requirements. Thank you.
  `.trim();

  return { koreanPrompt, englishPrompt };
};

const PromptDisplay: React.FC<{ title: string, content: string }> = ({ title, content }) => {
  const [isCopied, copy] = useClipboard();
  return (
    <div>
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <button
          onClick={() => copy(content)}
          className="flex items-center px-3 py-1 text-sm font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 focus:outline-none"
        >
          <ClipboardIcon />
          {isCopied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className="mt-2 p-4 bg-gray-900 text-white rounded-md text-sm whitespace-pre-wrap overflow-x-auto font-mono">
        {content}
      </pre>
    </div>
  );
};


const Step4Result: React.FC<Props> = ({ formData, onBack }) => {
  const { koreanPrompt, englishPrompt } = generatePrompts(formData);

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-semibold text-gray-700">Your Generated Prompts</h2>
      <p className="text-gray-600">Your detailed project brief is ready. Copy the prompt below and provide it to VibeCoding to start your project.</p>
      
      <PromptDisplay title="Korean Prompt (한글 프롬프트)" content={koreanPrompt} />
      <PromptDisplay title="English Prompt" content={englishPrompt} />
      
      <div className="flex justify-start pt-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center px-6 py-2 border border-gray-300 text-base font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <ArrowLeftIcon />
          Back
        </button>
      </div>
    </div>
  );
};

export default Step4Result;