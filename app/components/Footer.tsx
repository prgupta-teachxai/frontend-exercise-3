'use client';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import IconButton from '@mui/material/IconButton';
import XIcon from '@mui/icons-material/X';
import YouTubeIcon from '@mui/icons-material/YouTube';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';

const footerLinks = {
  product: [
    { name: 'Figma Design', href: '#' },
    { name: 'Dev Mode', href: '#' },
    { name: 'FigJam', href: '#' },
    { name: 'Figma Slides', href: '#' },
    { name: 'Figma Draw', badge: 'NEW', href: '#' },
    { name: 'Figma Buzz', badge: 'BETA', href: '#' },
    { name: 'Figma Sites', badge: 'BETA', href: '#' },
    { name: 'Figma Make', badge: 'NEW', href: '#' },
    { name: 'AI', href: '#' },
    { name: 'Downloads', href: '#' },
    { name: 'Release notes', href: '#' },
  ],
  useCases: [
    { name: 'UI design', href: '#' },
    { name: 'UX design', href: '#' },
    { name: 'Wireframing', href: '#' },
    { name: 'Diagramming', href: '#' },
    { name: 'Prototyping', href: '#' },
    { name: 'Brainstorming', href: '#' },
    { name: 'Presentation Maker', href: '#' },
    { name: 'Online whiteboard', href: '#' },
    { name: 'Strategic planning', href: '#' },
    { name: 'Mind mapping', href: '#' },
    { name: 'Concept map', href: '#' },
    { name: 'AI app builder', href: '#' },
    { name: 'AI prototype generator', href: '#' },
    { name: 'AI website builder', href: '#' },
    { name: 'AI wireframe generator', href: '#' },
  ],
  resources: [
    { name: 'Blog', href: '#' },
    { name: 'Best practices', href: '#' },
    { name: 'GIF maker', href: '#' },
    { name: 'QR code generator', href: '#' },
    { name: 'Color wheel', href: '#' },
    { name: 'Colors', href: '#' },
    { name: 'Color picker', href: '#' },
    { name: 'Color palettes', href: '#' },
    { name: 'Color palette generator', href: '#' },
    { name: 'Color contrast checker', href: '#' },
    { name: 'Font library', href: '#' },
    { name: 'Lorem ipsum generator', href: '#' },
    { name: 'Templates', href: '#' },
    { name: 'Developers', href: '#' },
    { name: 'Integrations', href: '#' },
    { name: 'Affiliate program', href: '#' },
    { name: 'Resource library', href: '#' },
    { name: 'Reports and insights', href: '#' },
    { name: 'Support', href: '#' },
    { name: 'Status', href: '#' },
    { name: 'Legal and privacy', href: '#' },
    { name: 'Modern slavery statement (UK)', href: '#' },
    { name: 'Climate disclosure statement', href: '#' },
  ],
  company: [
    { name: 'Events', href: '#' },
    { name: 'Customers', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Newsroom', href: '#' },
    { name: 'Investors', href: '#' },
  ],
  plans: [
    { name: 'Pricing', href: '#' },
    { name: 'Enterprise', href: '#' },
    { name: 'Organization', href: '#' },
    { name: 'Professional', href: '#' },
  ],
};

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#000',
        color: '#fff',
        pt: { xs: 6, sm: 10 },
        pb: 4,
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          px: { xs: 3, sm: 6, md: 8 },
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(4, 1fr)',
            },
            gap: { xs: 4, md: 6 },
            mb: 6,
          }}
        >
          {/* Logo and Social Links Column */}
          <Box>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                mb: 3,
                fontSize: '28px',
              }}
            >
              Figma
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton
                sx={{
                  bgcolor: '#333',
                  color: '#fff',
                  width: 36,
                  height: 36,
                  '&:hover': { bgcolor: '#444' },
                }}
              >
                <XIcon sx={{ fontSize: 18 }} />
              </IconButton>
              <IconButton
                sx={{
                  bgcolor: '#333',
                  color: '#fff',
                  width: 36,
                  height: 36,
                  '&:hover': { bgcolor: '#444' },
                }}
              >
                <YouTubeIcon sx={{ fontSize: 18 }} />
              </IconButton>
              <IconButton
                sx={{
                  bgcolor: '#333',
                  color: '#fff',
                  width: 36,
                  height: 36,
                  '&:hover': { bgcolor: '#444' },
                }}
              >
                <InstagramIcon sx={{ fontSize: 18 }} />
              </IconButton>
              <IconButton
                sx={{
                  bgcolor: '#333',
                  color: '#fff',
                  width: 36,
                  height: 36,
                  '&:hover': { bgcolor: '#444' },
                }}
              >
                <FacebookIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Box>
          </Box>

          {/* Product Column */}
          <Box>
            <Typography
              variant="overline"
              sx={{
                fontWeight: 600,
                mb: 2,
                display: 'block',
                fontSize: '11px',
                letterSpacing: '1px',
                color: '#999',
              }}
            >
              PRODUCT
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {footerLinks.product.map((link) => (
                <Box key={link.name} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Link
                    href={link.href}
                    sx={{
                      color: '#fff',
                      textDecoration: 'none',
                      fontSize: '14px',
                      '&:hover': { textDecoration: 'underline' },
                    }}
                  >
                    {link.name}
                  </Link>
                  {link.badge && (
                    <Box
                      component="span"
                      sx={{
                        bgcolor: '#333',
                        color: '#fff',
                        px: 0.75,
                        py: 0.25,
                        fontSize: '9px',
                        fontWeight: 700,
                        borderRadius: '3px',
                        letterSpacing: '0.5px',
                      }}
                    >
                      {link.badge}
                    </Box>
                  )}
                </Box>
              ))}
            </Box>

            <Typography
              variant="overline"
              sx={{
                fontWeight: 600,
                mt: 4,
                mb: 2,
                display: 'block',
                fontSize: '11px',
                letterSpacing: '1px',
                color: '#999',
              }}
            >
              PLANS
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {footerLinks.plans.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  sx={{
                    color: '#fff',
                    textDecoration: 'none',
                    fontSize: '14px',
                    '&:hover': { textDecoration: 'underline' },
                  }}
                >
                  {link.name}
                </Link>
              ))}
            </Box>
          </Box>

          {/* Use Cases Column */}
          <Box>
            <Typography
              variant="overline"
              sx={{
                fontWeight: 600,
                mb: 2,
                display: 'block',
                fontSize: '11px',
                letterSpacing: '1px',
                color: '#999',
              }}
            >
              USE CASES
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {footerLinks.useCases.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  sx={{
                    color: '#fff',
                    textDecoration: 'none',
                    fontSize: '14px',
                    '&:hover': { textDecoration: 'underline' },
                  }}
                >
                  {link.name}
                </Link>
              ))}
            </Box>
          </Box>

          {/* Resources & Company Column */}
          <Box>
            <Typography
              variant="overline"
              sx={{
                fontWeight: 600,
                mb: 2,
                display: 'block',
                fontSize: '11px',
                letterSpacing: '1px',
                color: '#999',
              }}
            >
              RESOURCES
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 4 }}>
              {footerLinks.resources.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  sx={{
                    color: '#fff',
                    textDecoration: 'none',
                    fontSize: '14px',
                    '&:hover': { textDecoration: 'underline' },
                  }}
                >
                  {link.name}
                </Link>
              ))}
            </Box>

            <Typography
              variant="overline"
              sx={{
                fontWeight: 600,
                mb: 2,
                display: 'block',
                fontSize: '11px',
                letterSpacing: '1px',
                color: '#999',
              }}
            >
              COMPANY
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {footerLinks.company.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  sx={{
                    color: '#fff',
                    textDecoration: 'none',
                    fontSize: '14px',
                    '&:hover': { textDecoration: 'underline' },
                  }}
                >
                  {link.name}
                </Link>
              ))}
            </Box>
          </Box>
        </Box>

        {/* Bottom Bar */}
        <Box
          sx={{
            pt: 4,
            borderTop: '1px solid #333',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          <Link
            href="#"
            sx={{
              color: '#999',
              textDecoration: 'underline',
              fontSize: '13px',
              '&:hover': { color: '#fff' },
            }}
          >
            Cookie settings
          </Link>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="body2" sx={{ color: '#999', fontSize: '13px' }}>
              🌐 English
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}