'use client';

import { useState, SyntheticEvent } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

const faqs = [
  {
    question: 'What is a seat?',
    answer: 'A seat is a license for one person to access Figma products. Different seat types give access to different features and products.',
  },
  {
    question: 'Where can I see a breakdown of seats and associated costs?',
    answer: 'You can view a detailed breakdown of all seat types and their pricing on our pricing page or in your team settings.',
  },
  {
    question: 'Can I buy Figma Design on its own?',
    answer: 'Yes, you can purchase individual seats for Figma Design. Visit our pricing page to see all available options.',
  },
  {
    question: 'How does team-based pricing work?',
    answer: 'Team-based pricing allows you to add multiple seats to your team. You only pay for the seats you use, and you can add or remove seats at any time.',
  },
  {
    question: 'How can I adjust who has admin privileges?',
    answer: 'Team admins can manage user permissions in the team settings. Navigate to Settings > Members to adjust admin privileges.',
  },
  {
    question: 'Can you send me an invoice?',
    answer: 'Yes, invoices are available for annual plans and can be accessed in your billing settings. Contact sales for custom invoicing options.',
  },
  {
    question: 'What if more seats are added to my annual Professional plan?',
    answer: 'Additional seats added mid-cycle will be prorated based on the remaining time in your billing period.',
  },
  {
    question: 'What if more seats are added to my Organization plan?',
    answer: 'New seats will be charged at the current rate and prorated for the remainder of your billing cycle.',
  },
  {
    question: 'How do I cancel my paid plan?',
    answer: 'You can cancel your plan at any time from your billing settings. Your plan will remain active until the end of the current billing period.',
  },
  {
    question: 'Do you have a discount for schools or classrooms?',
    answer: 'Yes! Figma is free for students and educators. Apply for an education discount through our education program.',
  },
  {
    question: 'Do you have a discount for non-profits?',
    answer: 'Yes, we offer special pricing for qualifying non-profit organizations. Contact our sales team to learn more.',
  },
  {
    question: 'Do you charge sales tax or applicable consumption taxes?',
    answer: 'Sales tax may apply depending on your location. Tax will be calculated at checkout based on your billing address.',
  },
  {
    question: 'Where can I find Dev Mode?',
    answer: 'Dev Mode is available in the top-right corner of any Figma Design file. Click the toggle to switch between Design and Dev Mode.',
  },
  {
    question: 'Do I need to purchase Dev Mode to inspect files?',
    answer: 'No, viewers can inspect files in Dev Mode for free. Dev Mode seats unlock additional features like code snippets and plugins.',
  },
  {
    question: 'How do AI credits work?',
    answer: 'AI credits are used for AI-powered features. Each plan includes a monthly allocation of credits that reset at the start of each billing cycle.',
  },
  {
    question: 'Can I try Figma Sites if Im on a Starter plan?',
    answer: 'Yes, Figma Sites (Beta) is available on all plans including the free Starter plan.',
  },
  {
    question: 'Who has access to Figma Buzz?',
    answer: 'Figma Buzz (Beta) is available to all users on Professional, Organization, and Enterprise plans.',
  },
  {
    question: 'Do you offer Figma for government teams?',
    answer: 'Yes, we offer special plans for government teams with enhanced security and compliance features. Contact sales for details.',
  },
];

export default function PricingFAQ() {
  const [expanded, setExpanded] = useState<string | false>(false);

  const handleChange = (panel: string) => (event: SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Box
      sx={{
        bgcolor: '#F0F4E8',
        py: { xs: 6, sm: 10 },
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          px: { xs: 2, sm: 4, md: 8 },
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '40% 1fr' },
            gap: { xs: 4, md: 8 },
          }}
        >
          {/* Left Sidebar - Sticky - 40% width */}
          <Box
            sx={{
              position: { xs: 'relative', md: 'sticky' },
              top: 100,
              alignSelf: 'flex-start',
            }}
          >
            <Typography
              variant="h3"
              sx={{
                fontSize: { xs: '32px', sm: '40px' },
                fontWeight: 700,
                mb: 2,
              }}
            >
              Pricing FAQs
            </Typography>
            <Link
              href="#"
              sx={{
                color: 'text.primary',
                textDecoration: 'underline',
                fontSize: '14px',
                fontWeight: 500,
              }}
            >
              See more FAQs
            </Link>
          </Box>

          {/* Right Content - Scrollable - 60% width */}
          <Box>
            {faqs.map((faq, index) => (
              <Accordion
                key={index}
                expanded={expanded === `panel${index}`}
                onChange={handleChange(`panel${index}`)}
                sx={{
                  bgcolor: 'transparent',
                  boxShadow: 'none',
                  borderBottom: '1px solid',
                  borderColor: 'rgba(0, 0, 0, 0.2)',
                  '&:before': {
                    display: 'none',
                  },
                  '&:last-child': {
                    borderBottom: '1px solid',
                    borderColor: 'rgba(0, 0, 0, 0.2)',
                  },
                }}
                disableGutters
              >
                <AccordionSummary
                  expandIcon={
                    <KeyboardArrowDownIcon
                      sx={{
                        color: 'text.primary',
                        fontSize: 28,
                      }}
                    />
                  }
                  sx={{
                    px: 0,
                    py: 2.5,
                    minHeight: 'auto',
                    '&.Mui-expanded': {
                      minHeight: 'auto',
                    },
                    '& .MuiAccordionSummary-content': {
                      margin: 0,
                      '&.Mui-expanded': {
                        margin: 0,
                      },
                    },
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontSize: { xs: '18px', sm: '20px' },
                      fontWeight: 400,
                      color: 'text.primary',
                    }}
                  >
                    {faq.question}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails
                  sx={{
                    px: 0,
                    pb: 3,
                    pt: 0,
                  }}
                >
                  <Typography
                    variant="body1"
                    sx={{
                      color: 'text.secondary',
                      fontSize: '16px',
                      lineHeight: 1.6,
                    }}
                  >
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}