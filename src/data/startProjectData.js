export const startProjectPageContent = {
  heroTitle: 'START A PROJECT',
  heroHeadingId: 'start-project-hero-heading',
};

export const initialProjectFormState = {
  brandName: '',
  slogan: '',
  businessType: '',
  interestedIn: [],
  colourPreferences: '',
  competitorWebsite: '',
  logoDescription: '',
  contactName: '',
  email: '',
  contactNumber: '',
  websiteUrl: '',
  captchaInput: '',
};

export const startProjectFormContent = {
  sectionHeadingId: 'start-building-heading',
  headingPrefix: 'Start Building Your ',
  headingHighlight: 'Brand',
  introText:
    'We provide you with a unique feature, where you only pay $10 as initial payment to confirm your order. We create unique logo concepts for you based on the information you provide and continue to make edits to the concepts until you are happy with the logo. We only charge you the balance payment at the time of approval of logo.',
  submitLabel: 'Submit',
  selectedBadgeLabel: 'Selected',
  topFields: [
    {
      id: 'brandName',
      label: 'Brand Name / Logo Name',
      type: 'text',
      placeholder: 'Enter the name of your brand. Eg - Nikie',
    },
    {
      id: 'slogan',
      label: 'Slogan',
      type: 'text',
      placeholder: 'Enter the slogan of your brand',
    },
  ],
  businessTypeField: {
    labelId: 'business-type-label',
    label: 'Select your Business Type',
    placeholder: 'Select business type',
    options: [
      'Bold | Serious | Brick & Motor',
      'Modern | Cutting Edge | High Tech | Corporate',
      'Small Business | Professional | Family Business | Traditional',
      'Kids | Funny | Jolly',
    ],
  },
  extraServicesField: {
    labelId: 'interested-in-label',
    label: 'Are You Also Interested In ?',
    placeholder: 'Select',
    options: [
      'Brochure Design',
      'Website Design and Development',
      'Android App development',
      'iOS App development',
    ],
  },
  detailFields: [
    {
      id: 'colourPreferences',
      label: 'Colour Preferences (if any)',
      type: 'text',
      placeholder: 'Tell us about your colour preferences',
    },
    {
      id: 'competitorWebsite',
      label: 'Competitor\u2019s Website',
      type: 'url',
      placeholder: "URL of your competitor's website",
    },
    {
      id: 'logoDescription',
      label: 'Logo Should Describe your Company As ?',
      type: 'text',
      placeholder: 'What should your logo describe your company as?',
    },
    {
      id: 'contactName',
      label: 'Contact Person / Your Name',
      type: 'text',
      placeholder: "Enter your contact person's name",
    },
    {
      id: 'email',
      label: 'Email ID',
      type: 'email',
      placeholder: 'Enter your email ID',
    },
    {
      id: 'contactNumber',
      label: 'Contact Number',
      type: 'tel',
      placeholder: "Enter your contact person's number",
    },
    {
      id: 'websiteUrl',
      label: 'Give us your Website URL',
      type: 'url',
      placeholder: 'Give us your website URL',
    },
  ],
  captcha: {
    id: 'captchaInput',
    label: 'Captcha Code',
    placeholder: 'Enter Captcha Code',
    code: 'dA7F2',
    ariaLabel: 'Captcha code dA7F2',
  },
  validationMessages: {
    missingRequired: 'Please fill in Brand Name, Contact Person, and Email ID.',
    invalidCaptcha: 'Captcha code does not match. Please enter dA7F2.',
    success:
      'Thank you! Your project brief has been received. Our design team will contact you shortly.',
  },
};
