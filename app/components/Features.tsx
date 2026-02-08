'use client';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';

const seatFeatures = [
  {
    title: 'The Collab seat makes it easy to work together.',
    features: [
      { icon: '🎨', text: 'Brainstorm in', product: 'FigJam', color: '#8B5CF6' },
      { icon: '📊', text: 'Present in', product: 'Figma Slides', color: '#F97316' },
    ],
  },
  {
    title: 'The Dev seat gives devs the details they need.',
    features: [
      { icon: '🎨', text: 'Brainstorm in', product: 'FigJam', color: '#8B5CF6' },
      { icon: '📊', text: 'Present in', product: 'Figma Slides', color: '#F97316' },
      { icon: '💎', text: 'Build in', product: 'Dev Mode', color: '#10B981' },
      { icon: '🎀', text: 'Promote in', product: 'Figma Buzz', color: '#EC4899' },
    ],
  },
  {
    title: 'The Full seat connects your entire workflow.',
    features: [
      { icon: '🎨', text: 'Brainstorm in', product: 'FigJam', color: '#8B5CF6' },
      { icon: '📊', text: 'Present in', product: 'Figma Slides', color: '#F97316' },
      { icon: '💎', text: 'Build in', product: 'Dev Mode', color: '#10B981' },
      { icon: '🎯', text: 'Create in', product: 'Figma Design', color: '#06B6D4' },
      { icon: '✏️', text: 'Illustrate in', product: 'Figma Draw', color: '#0EA5E9' },
      { icon: '🎀', text: 'Promote in', product: 'Figma Buzz', color: '#EC4899' },
      { icon: '🌐', text: 'Publish in', product: 'Figma Sites', color: '#6366F1' },
      { icon: '🧭', text: 'Explore in', product: 'Figma Make', color: '#64748B' },
    ],
  },
];

export default function Features() {
  return (
    <Container 
      maxWidth={false}
      sx={{ 
        py: { xs: 8, sm: 12, md: 16 },
        px: { xs: 2, sm: 4, md: 8 },
      }}
    >
      <Box sx={{ mb: 8, textAlign: 'center' }}>
        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: '32px', sm: '42px', md: '52px' },
            fontWeight: 700,
            lineHeight: 1.2,
            mb: 2,
          }}
        >
          Not sure which seat is right for you? We've got you.
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          gap: 3,
        }}
      >
        {seatFeatures.map((seat, index) => (
          <Card
            key={index}
            sx={{
              p: 4,
              border: '1px solid',
              borderColor: 'divider',
              boxShadow: 'none',
              borderRadius: 2,
              bgcolor: 'background.paper',
            }}
          >
            <Typography
              variant="h5"
              sx={{
                fontSize: { xs: '22px', sm: '26px' },
                fontWeight: 600,
                mb: 4,
                lineHeight: 1.3,
              }}
            >
              {seat.title}
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              {seat.features.map((feature, idx) => (
                <Box
                  key={idx}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                  }}
                >
                  <Box
                    sx={{
                      fontSize: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 28,
                      height: 28,
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Typography
                    variant="body1"
                    sx={{
                      fontSize: '15px',
                      color: 'text.primary',
                    }}
                  >
                    {feature.text}{' '}
                    <Typography
                      component="span"
                      sx={{
                        fontWeight: 600,
                        textDecoration: 'underline',
                        textDecorationColor: feature.color,
                        textUnderlineOffset: '3px',
                        textDecorationThickness: '2px',
                      }}
                    >
                      {feature.product}
                    </Typography>
                  </Typography>
                </Box>
              ))}
            </Box>
          </Card>
        ))}
      </Box>
    </Container>
  );
}