'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { keyframes } from '@mui/material/styles';

const logos = [
  { name: 'coinbase', src: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Coinbase.svg' },
  { name: 'Dropbox', src: 'https://upload.wikimedia.org/wikipedia/commons/c/cb/Dropbox_logo_2017.svg' },
  { name: 'HackerRank', src: 'https://upload.wikimedia.org/wikipedia/commons/4/40/HackerRank_Icon-1000px.png' },
  { name: 'Rakuten', src: 'https://upload.wikimedia.org/wikipedia/commons/7/77/Rakuten_2020_logo.svg' },
  { name: 'Vodafone', src: 'https://upload.wikimedia.org/wikipedia/commons/a/a6/Vodafone_icon.svg' },
  { name: 'Atlassian', src: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Atlassian-logo.svg' },
  { name: 'Braintree', src: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/Braintree-logo.svg' },
  { name: 'Dribbble', src: 'https://upload.wikimedia.org/wikipedia/commons/f/f3/Dribbble_icon.svg' },
  { name: 'GitHub', src: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Octicons-mark-github.svg' },
  { name: 'Microsoft', src: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg' },
  { name: 'One Medical', src: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/1Life_Healthcare_logo.svg' },
  { name: 'Slack', src: 'https://upload.wikimedia.org/wikipedia/commons/b/b9/Slack_Technologies_Logo.svg' },
  { name: 'New York Times', src: 'https://upload.wikimedia.org/wikipedia/commons/5/58/NewYorkTimes.svg' },
  { name: 'Zoom', src: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Zoom_Communications_Logo.svg' },
  { name: 'Walgreens', src: 'https://upload.wikimedia.org/wikipedia/commons/6/68/Walgreens_Logo.svg' },
  { name: 'Airbnb', src: 'https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg' },
  { name: 'Asana', src: 'https://upload.wikimedia.org/wikipedia/commons/3/3b/Asana_logo.svg' },
  { name: 'BasicDept', src: 'https://basicagency.com/wp-content/uploads/2020/01/basic-dept-logo.svg' },
];

const scroll = keyframes`
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
`;

export default function LogoCollection() {
  return (
    <Box
      id="logoCollection"
      sx={{
        py: 6,
        bgcolor: '#F5F5DC',
        overflow: 'hidden',
      }}
    >
      <Typography
        component="p"
        variant="caption"
        align="center"
        sx={{
          color: 'text.secondary',
          mb: 4,
          fontWeight: 600,
          fontSize: '11px',
          letterSpacing: '1px',
          textTransform: 'uppercase',
        }}
      >
        Trusted by teams at
      </Typography>

      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          width: '100%',
          '&::before, &::after': {
            content: '""',
            position: 'absolute',
            top: 0,
            width: '100px',
            height: '100%',
            zIndex: 2,
            pointerEvents: 'none',
          },
          '&::before': {
            left: 0,
            background: 'linear-gradient(to right, #F5F5DC, transparent)',
          },
          '&::after': {
            right: 0,
            background: 'linear-gradient(to left, #F5F5DC, transparent)',
          },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            animation: `${scroll} 40s linear infinite`,
            width: 'max-content',
          }}
        >
          {/* First set of logos */}
          {logos.map((logo, index) => (
            <Box
              key={`first-${index}`}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                px: 4,
                minWidth: '150px',
              }}
            >
              <img
                src={logo.src}
                alt={logo.name}
                style={{
                  height: '32px',
                  width: 'auto',
                  maxWidth: '120px',
                  objectFit: 'contain',
                  opacity: 0.6,
                  filter: 'grayscale(100%)',
                }}
              />
            </Box>
          ))}
          {/* Duplicate set for seamless loop */}
          {logos.map((logo, index) => (
            <Box
              key={`second-${index}`}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                px: 4,
                minWidth: '150px',
              }}
            >
              <img
                src={logo.src}
                alt={logo.name}
                style={{
                  height: '32px',
                  width: 'auto',
                  maxWidth: '120px',
                  objectFit: 'contain',
                  opacity: 0.6,
                  filter: 'grayscale(100%)',
                }}
              />
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}