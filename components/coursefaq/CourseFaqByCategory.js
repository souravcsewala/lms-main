import MrcpFaq from './MrcpFaq';
import MrcpPacesFaq from './MrcpPacesFaq';
import EdicFaq from './EdicFaq';


// Map course categories to FAQ components
const categoryFaqMap = {
  'mrcp': MrcpFaq,
  'mrcp-paces': MrcpPacesFaq,
  'edic': EdicFaq,
  'mbbs': null, // No FAQ component yet
  'neetpg': null, // No FAQ component yet
  'mrcp-part-2': MrcpFaq, // Use MRCP FAQ as default for part-2
  'mrcp-part-1': MrcpFaq, // Use MRCP FAQ as default for part-1
  'critical-care': EdicFaq, // No FAQ component yet
};


// Helper to extract FAQ data from a FAQ component (expects a static faqs array)
function getFaqsFromComponent(FaqComponent) {
  // Try to access the faqs array if exported
  if (FaqComponent && FaqComponent.faqs) return FaqComponent.faqs;
  // Otherwise, try to instantiate and get faqs (for function components)
  try {
    const instance = FaqComponent();
    if (instance && instance.props && instance.props.faqs) return instance.props.faqs;
  } catch {}
  return null;
}

// SEO wrapper: returns a component that renders both the FAQ and the JSON-LD schema
function withFaqSchema(FaqComponent) {
  if (!FaqComponent) return null;
  // Try to get the faqs array from the component
  const faqs = FaqComponent.faqs || null;
  return function FaqWithSchema(props) {
    // If faqs are not statically exported, fallback to nothing
    if (!faqs) return <FaqComponent {...props} />;
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(faq => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    };
    return <>
      <FaqComponent {...props} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>;
  };
}

export function getCourseFaqComponent(category) {
  const FaqComponent = categoryFaqMap[category] || null;
  return FaqComponent ? withFaqSchema(FaqComponent) : null;
}
