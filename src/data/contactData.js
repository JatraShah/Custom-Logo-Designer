export const contactPageContent = {
  heroTitle: 'CONTACT US',
  heroHeadingId: 'contact-page-heading',
};

export const contactMapData = {
  regionLabel: 'Studio Location Map',
  title: 'Custom Logo Designer Studio Location - Gotri Road, Vadodara',
  embedUrl:
    'https://www.google.com/maps?q=Senate+Square+Gotri+Road+Vadodara+390021&output=embed',
};

export const initialContactFormState = {
  fullName: '',
  city: '',
  contactNumber: '',
  email: '',
  comment: '',
  captchaInput: '',
};

export const contactFormContent = {
  sectionHeadingId: 'get-in-touch-heading',
  headingPrefix: 'Get in Touch With ',
  headingHighlight: 'Us',
  rowFields: [
    [
      {
        id: 'fullName',
        label: 'Full Name',
        type: 'text',
        placeholder: 'Enter Full Name',
      },
      {
        id: 'city',
        label: 'City',
        type: 'text',
        placeholder: 'Enter City',
      },
    ],
    [
      {
        id: 'contactNumber',
        label: 'Contact Number',
        type: 'tel',
        placeholder: 'Enter Contact Number',
      },
      {
        id: 'email',
        label: 'Email ID',
        type: 'email',
        placeholder: 'Enter Email ID',
      },
    ],
  ],
  commentField: {
    id: 'comment',
    label: 'Comment',
    placeholder: 'Type..',
  },
  captcha: {
    id: 'contactCaptcha',
    label: 'Captcha',
    placeholder: 'Enter Captcha',
    code: 'rggsfsefadw',
    ariaLabel: 'Captcha code rggsfsefadw',
  },
  submitLabel: 'Submit',
  validationMessages: {
    missingRequired: 'Please fill in Full Name and Email ID.',
    invalidCaptcha: 'Captcha code does not match. Please enter rggsfsefadw.',
    success:
      'Thank you for getting in touch! Our team will respond to your message shortly.',
  },
};
