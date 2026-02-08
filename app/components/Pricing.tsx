'use client';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { useState } from 'react';

const productIcons = ['🎨', '📊', '💎', '🎯', '✏️', '⚡', '🌐', '🛠️'];

const tiers = [
  {
    title: 'Starter',
    subtitle: 'Free',
    plans: [],
    buttonText: 'Select plan',
    buttonVariant: 'outlined',
    features: [
      'Are working on personal projects',
      'Need basic design, presentation, and brainstorming tools',
      'Want to try Figma products',
    ],
    keyFeatures: [
      'Unlimited drafts',
      'UI kits and templates',
      'Basic design file inspection',
      '150 AI credits/day, up to 500 AI credits/mo',
    ],
  },
  {
    title: 'Professional',
    billingToggle: true,
    plans: [
      { name: 'Collab seat', price: 3, monthly: 3, annual: 3, icons: ['🎨', '📊'] },
      { name: 'Dev seat', price: 12, monthly: 12, annual: 12, icons: ['🎨', '📊', '💎', '✏️'] },
      { name: 'Full seat', price: 16, monthly: 16, annual: 16, icons: ['🎨', '📊', '💎', '🎯', '✏️', '⚡', '🌐', '🛠️'] },
    ],
    buttonText: 'Select plan',
    buttonVariant: 'contained',
    features: [
      'Are a professional or part of a small team',
      'Need unlimited files and projects for a single team',
      'Want advanced prototyping tools and easier dev handoff',
    ],
    keyFeatures: [
      'Unlimited files and projects',
      'Team-wide design libraries',
      'Advanced Dev Mode inspection and MCP Server',
      '3,000 AI credits/mo for Full seat',
    ],
  },
  {
    title: 'Organization',
    subtitle: 'Billed annually',
    plans: [
      { name: 'Collab seat', price: 5, icons: ['🎨', '📊'] },
      { name: 'Dev seat', price: 25, icons: ['🎨', '📊', '💎', '✏️'] },
      { name: 'Full seat', price: 55, icons: ['🎨', '📊', '💎', '🎯', '✏️', '⚡', '🌐', '🛠️'] },
    ],
    buttonText: 'Select plan',
    buttonVariant: 'contained',
    linkText: 'Contact sales',
    features: [
      'Are a business that designs products across your organization',
      'Need unlimited teams and basic security',
      'Want to centralize assets, libraries, and workflows across departments',
    ],
    keyFeatures: [
      'Unlimited teams',
      'Shared libraries and fonts',
      'Centralized admin tools',
      '3,500 AI credits/mo for Full seat',
    ],
  },
  {
    title: 'Enterprise',
    subtitle: 'Billed annually',
    plans: [
      { name: 'Collab seat', price: 5, icons: ['🎨', '📊'] },
      { name: 'Dev seat', price: 35, icons: ['🎨', '📊', '💎', '✏️'] },
      { name: 'Full seat', price: 90, icons: ['🎨', '📊', '💎', '🎯', '✏️', '⚡', '🌐', '🛠️'] },
    ],
    buttonText: 'Contact sales',
    buttonVariant: 'contained',
    linkText: 'Learn more',
    features: [
      'Are a business designing for multiple products or brands',
      'Need enterprise-level security',
      'Want scalable design systems and simpler admin management',
    ],
    keyFeatures: [
      'Custom team workspaces',
      'Design system theming and APIs',
      'SCIM seat management',
      '4,250 AI credits/mo for Full seat',
    ],
  },
];

export default function Pricing() {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');

  const handleBillingChange = (
    event: React.MouseEvent<HTMLElement>,
    newBilling: 'monthly' | 'annual',
  ) => {
    if (newBilling !== null) {
      setBilling(newBilling);
    }
  };

  return (
    <Container
      maxWidth={false}
      sx={{
        pt: { xs: 6, sm: 10 },
        pb: { xs: 8, sm: 12 },
        px: { xs: 2, sm: 4, md: 8 },
      }}
    >
      <Box sx={{ mb: 6 }}>
        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: '36px', sm: '48px', md: '56px' },
            fontWeight: 700,
            mb: 2,
            lineHeight: 1.2,
          }}
        >
          Pick your plan,
          <br />
          choose your seats
        </Typography>
      </Box>

      <Box
        sx={{
          mb: 4,
          p: 3,
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 2,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Box>
          <Typography variant="body2" sx={{ mb: 1 }}>
            Seats give you access to Figma products:
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Typography variant="body2">🎨 FigJam</Typography>
            <Typography variant="body2">📊 Figma Slides</Typography>
            <Typography variant="body2">💎 Dev Mode</Typography>
            <Typography variant="body2">🎯 Figma Design</Typography>
            <Typography variant="body2">✏️ Figma Draw</Typography>
            <Typography variant="body2">⚡ Figma Buzz</Typography>
            <Typography variant="body2">🌐 Figma Sites</Typography>
            <Typography variant="body2">🛠️ Figma Make</Typography>
          </Box>
        </Box>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Prices in USD
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', gap: 3, flexWrap: { xs: 'wrap', lg: 'nowrap' } }}>
        {tiers.map((tier) => (
          <Card
            key={tier.title}
            sx={{
              flex: 1,
              minWidth: { xs: '100%', sm: '280px', lg: '0' },
              p: 3,
              border: '1px solid',
              borderColor: 'divider',
              boxShadow: 'none',
              borderRadius: 2,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
              {tier.title}
            </Typography>

            {tier.billingToggle && (
              <ToggleButtonGroup
                value={billing}
                exclusive
                onChange={handleBillingChange}
                size="small"
                sx={{ mb: 3, alignSelf: 'flex-start' }}
              >
                <ToggleButton value="monthly">Monthly</ToggleButton>
                <ToggleButton value="annual">Annual</ToggleButton>
              </ToggleButtonGroup>
            )}

            {tier.subtitle && (
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
                {tier.subtitle}
              </Typography>
            )}

            <Box sx={{ mb: 3, flexGrow: 1 }}>
              {tier.plans.length > 0 ? (
                tier.plans.map((plan) => (
                  <Box
                    key={plan.name}
                    sx={{
                      py: 2,
                      borderBottom: '1px solid',
                      borderColor: 'divider',
                      '&:last-child': { borderBottom: 'none' },
                    }}
                  >
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {plan.name}
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        ${plan.price}
                        <Typography component="span" variant="body2" sx={{ color: 'text.secondary' }}>
                          /mo
                        </Typography>
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 0.5 }}>
                      {plan.icons.map((icon, idx) => (
                        <Typography key={idx} variant="body2">
                          {icon}
                        </Typography>
                      ))}
                    </Box>
                  </Box>
                ))
              ) : null}
            </Box>

            <Button
              fullWidth
              variant={tier.buttonVariant as 'outlined' | 'contained'}
              sx={{
                mb: tier.linkText ? 1 : 3,
                py: 1.5,
                textTransform: 'none',
                fontWeight: 600,
                borderRadius: 2,
                bgcolor: tier.buttonVariant === 'contained' ? 'black' : 'transparent',
                color: tier.buttonVariant === 'contained' ? 'white' : 'text.primary',
                '&:hover': {
                  bgcolor: tier.buttonVariant === 'contained' ? 'rgba(0,0,0,0.8)' : 'transparent',
                },
              }}
            >
              {tier.buttonText}
            </Button>

            {tier.linkText && (
              <Button
                fullWidth
                variant="text"
                sx={{
                  mb: 3,
                  textTransform: 'none',
                  color: 'text.primary',
                  textDecoration: 'underline',
                }}
              >
                {tier.linkText}
              </Button>
            )}

            <Box sx={{ mb: 3 }}>
              <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                Choose {tier.title} if you:
              </Typography>
              <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
                {tier.features.map((feature, idx) => (
                  <Typography
                    component="li"
                    key={idx}
                    variant="body2"
                    sx={{ mb: 0.5, color: 'text.secondary' }}
                  >
                    {feature}
                  </Typography>
                ))}
              </Box>
            </Box>

            <Box>
              <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                Key features:
              </Typography>
              {tier.keyFeatures.map((feature, idx) => (
                <Box key={idx} sx={{ display: 'flex', gap: 1, mb: 1, alignItems: 'flex-start' }}>
                  <CheckCircleIcon sx={{ fontSize: 18, color: 'success.main', mt: 0.2 }} />
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {feature}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Card>
        ))}
      </Box>

      <Box sx={{ mt: 4, textAlign: 'center' }}>
        <Typography variant="body2" sx={{ mb: 1 }}>
          Figma is <Typography component="span" sx={{ textDecoration: 'underline', fontWeight: 600 }}>free for students and educators</Typography>.
        </Typography>
        <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
          Free seats with view and comment access are available on all plans.
        </Typography>
        <Button
          variant="text"
          sx={{
            textTransform: 'none',
            textDecoration: 'underline',
            color: 'text.primary',
            fontWeight: 600,
          }}
        >
          View all plan features
        </Button>
      </Box>
    </Container>
  );
}