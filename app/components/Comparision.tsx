'use client';

import { useState, SyntheticEvent } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

type FeatureValue = boolean | string;

interface SubFeature {
  name: string;
  starter: FeatureValue;
  professional: FeatureValue;
  organization: FeatureValue;
  enterprise: FeatureValue;
}

interface Feature {
  name: string;
  starter: FeatureValue;
  professional: FeatureValue;
  organization: FeatureValue;
  enterprise: FeatureValue;
  isKeyFeature?: boolean;
  subFeatures?: SubFeature[]; // Nested features
}

interface FeatureSection {
  category: string;
  features: Feature[];
}

const featureData: FeatureSection[] = [
  {
    category: 'Figma Design',
    features: [
      { 
        name: 'Components', 
        starter: true, 
        professional: true, 
        organization: true, 
        enterprise: true, 
        isKeyFeature: true,
        subFeatures: [
          { name: 'Create components', starter: true, professional: true, organization: true, enterprise: true },
          { name: 'Component properties', starter: true, professional: true, organization: true, enterprise: true },
          { name: 'Nested instances', starter: true, professional: true, organization: true, enterprise: true },
        ]
      },
      { name: 'Auto layout', starter: true, professional: true, organization: true, enterprise: true, isKeyFeature: true },
      { 
        name: 'Advanced drawing tools', 
        starter: true, 
        professional: true, 
        organization: true, 
        enterprise: true, 
        isKeyFeature: true,
        subFeatures: [
          { name: 'Vector networks', starter: true, professional: true, organization: true, enterprise: true },
          { name: 'Boolean operations', starter: true, professional: true, organization: true, enterprise: true },
          { name: 'Arc tool', starter: true, professional: true, organization: true, enterprise: true },
        ]
      },
      { name: 'Styles', starter: true, professional: true, organization: true, enterprise: true, isKeyFeature: true },
      { name: 'Interactive prototypes', starter: true, professional: true, organization: true, enterprise: true, isKeyFeature: true },
      { name: 'Video in prototypes', starter: 'Choose videos from the Figma Community', professional: 'Upload your own videos', organization: true, enterprise: true, isKeyFeature: true },
      { name: 'Variables', starter: true, professional: true, organization: true, enterprise: true, isKeyFeature: true },
      { name: 'MCP support', starter: true, professional: true, organization: true, enterprise: true, isKeyFeature: true },
      { name: 'Image editing (AI)', starter: false, professional: true, organization: true, enterprise: true, isKeyFeature: true },
      { name: 'Variable modes', starter: false, professional: '10 modes', organization: '20 modes', enterprise: 'Unlimited modes (via extended collections)', isKeyFeature: true },
      { name: 'Team libraries', starter: false, professional: true, organization: true, enterprise: true, isKeyFeature: true },
      { name: 'Design productivity tools (AI)', starter: false, professional: true, organization: true, enterprise: true },
      { name: 'Shared fonts', starter: false, professional: false, organization: true, enterprise: true },
      { name: 'Branching and merging', starter: false, professional: false, organization: true, enterprise: true },
      { name: 'In-app Library Analytics', starter: false, professional: false, organization: true, enterprise: true },
      { name: 'Organization-wide design systems', starter: false, professional: false, organization: true, enterprise: true },
      { name: 'Multi-brand design systems', starter: false, professional: false, organization: false, enterprise: true },
    ],
  },
  {
    category: 'Figma Draw',
    features: [
      { name: 'Drawing tools', starter: true, professional: true, organization: true, enterprise: true, isKeyFeature: true },
      { name: 'Layer styles', starter: true, professional: true, organization: true, enterprise: true },
    ],
  },
  {
    category: 'Dev Mode',
    features: [
      { name: 'Inspect designs', starter: true, professional: true, organization: true, enterprise: true, isKeyFeature: true },
      { name: 'Code generation', starter: true, professional: true, organization: true, enterprise: true, isKeyFeature: true },
    ],
  },
  {
    category: 'FigJam',
    features: [
      { name: 'Unlimited boards', starter: true, professional: true, organization: true, enterprise: true, isKeyFeature: true },
      { name: 'Templates', starter: true, professional: true, organization: true, enterprise: true, isKeyFeature: true },
    ],
  },
  {
    category: 'Figma Slides',
    features: [
      { name: 'Create presentations', starter: true, professional: true, organization: true, enterprise: true, isKeyFeature: true },
      { name: 'Present mode', starter: true, professional: true, organization: true, enterprise: true },
    ],
  },
  {
    category: 'Figma Make',
    features: [
      { name: 'Prototype builder', starter: true, professional: true, organization: true, enterprise: true, isKeyFeature: true },
    ],
  },
  {
    category: 'Figma Buzz (Beta)',
    features: [
      { name: 'Social features', starter: true, professional: true, organization: true, enterprise: true, isKeyFeature: true },
    ],
  },
  {
    category: 'Figma Sites (Beta)',
    features: [
      { name: 'Build websites', starter: true, professional: true, organization: true, enterprise: true, isKeyFeature: true },
    ],
  },
  {
    category: 'Platform',
    features: [
      { name: 'Version history', starter: true, professional: true, organization: true, enterprise: true, isKeyFeature: true },
      { name: 'File permissions', starter: true, professional: true, organization: true, enterprise: true },
    ],
  },
  {
    category: 'Admin',
    features: [
      { name: 'Team management', starter: false, professional: true, organization: true, enterprise: true, isKeyFeature: true },
      { name: 'SSO', starter: false, professional: false, organization: true, enterprise: true },
    ],
  },
  {
    category: 'Extensibility',
    features: [
      { name: 'Plugins', starter: true, professional: true, organization: true, enterprise: true, isKeyFeature: true },
      { name: 'Widgets', starter: true, professional: true, organization: true, enterprise: true },
    ],
  },
];

export default function Comparison() {
  const [expanded, setExpanded] = useState<string[]>(['Figma Design']);
  const [expandedSubFeatures, setExpandedSubFeatures] = useState<string[]>([]);
  const [seat, setSeat] = useState('Full seat');
  const [viewMode, setViewMode] = useState<'all' | 'key'>('all');

  const handleAccordionChange = (panel: string) => (event: SyntheticEvent, isExpanded: boolean) => {
    setExpanded(
      isExpanded
        ? [...expanded, panel]
        : expanded.filter((item) => item !== panel),
    );
  };

  const handleSubFeatureToggle = (featureName: string) => {
    setExpandedSubFeatures((prev) =>
      prev.includes(featureName)
        ? prev.filter((item) => item !== featureName)
        : [...prev, featureName]
    );
  };

  const handleSeatChange = (event: any) => {
    setSeat(event.target.value);
  };

  const handleViewModeChange = (
    event: React.MouseEvent<HTMLElement>,
    newMode: 'all' | 'key',
  ) => {
    if (newMode !== null) {
      setViewMode(newMode);
    }
  };

  const renderFeatureValue = (value: FeatureValue) => {
    if (typeof value === 'boolean') {
      return value ? (
        <CheckCircleIcon sx={{ color: '#10B981', fontSize: 24 }} />
      ) : (
        <RemoveCircleOutlineIcon sx={{ color: '#9CA3AF', fontSize: 24 }} />
      );
    }
    return (
      <Typography variant="body2" sx={{ textAlign: 'center', fontSize: '13px' }}>
        {value}
      </Typography>
    );
  };

  const getFilteredFeatures = (features: Feature[]) => {
    if (viewMode === 'key') {
      return features.filter(f => f.isKeyFeature);
    }
    return features;
  };

  return (
    <Container
      maxWidth={false}
      sx={{
        pt: { xs: 4, sm: 8 },
        pb: { xs: 8, sm: 12 },
        px: { xs: 2, sm: 4, md: 8 },
      }}
    >
      <Typography
        variant="h2"
        sx={{
          fontSize: { xs: '36px', sm: '48px' },
          fontWeight: 700,
          mb: 6,
        }}
      >
        Compare all features
      </Typography>

      {/* Controls */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 4,
          flexWrap: 'wrap',
          gap: 2,
        }}
      >
        <FormControl sx={{ minWidth: 200 }}>
          <Typography variant="caption" sx={{ mb: 0.5, color: 'text.secondary', fontWeight: 600 }}>
            SEAT
          </Typography>
          <Select
            value={seat}
            onChange={handleSeatChange}
            size="small"
            sx={{
              bgcolor: '#F3F4F6',
              '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
            }}
          >
            <MenuItem value="Collab seat">Collab seat</MenuItem>
            <MenuItem value="Dev seat">Dev seat</MenuItem>
            <MenuItem value="Full seat">Full seat</MenuItem>
          </Select>
        </FormControl>

        <ToggleButtonGroup
          value={viewMode}
          exclusive
          onChange={handleViewModeChange}
          size="small"
          sx={{
            bgcolor: '#F3F4F6',
            '& .MuiToggleButton-root': {
              border: 'none',
              textTransform: 'none',
              px: 2,
            },
          }}
        >
          <ToggleButton value="all">All features</ToggleButton>
          <ToggleButton value="key">Key features</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {/* Table Header */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr',
          borderBottom: '2px solid',
          borderColor: 'divider',
          pb: 2,
          mb: 2,
          gap: 2,
        }}
      >
        <Typography variant="body1" sx={{ fontWeight: 600 }}>Features</Typography>
        <Typography variant="body1" sx={{ fontWeight: 600, textAlign: 'center' }}>Starter</Typography>
        <Typography variant="body1" sx={{ fontWeight: 600, textAlign: 'center' }}>Professional</Typography>
        <Typography variant="body1" sx={{ fontWeight: 600, textAlign: 'center' }}>Organization</Typography>
        <Typography variant="body1" sx={{ fontWeight: 600, textAlign: 'center' }}>Enterprise</Typography>
      </Box>

      {/* Feature Sections */}
      {featureData.map((section) => {
        const filteredFeatures = getFilteredFeatures(section.features);
        if (filteredFeatures.length === 0) return null;

        return (
          <Accordion
            key={section.category}
            expanded={expanded.includes(section.category)}
            onChange={handleAccordionChange(section.category)}
            sx={{
              boxShadow: 'none',
              border: 'none',
              '&:before': { display: 'none' },
              mb: 0,
            }}
          >
            <AccordionSummary
              expandIcon={expanded.includes(section.category) ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
              sx={{
                borderBottom: '1px solid',
                borderColor: 'divider',
                px: 0,
                minHeight: 56,
                '&.Mui-expanded': {
                  minHeight: 56,
                },
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                {section.category}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ px: 0, py: 2 }}>
              {filteredFeatures.map((feature, idx) => (
                <Box key={idx}>
                  {/* Main Feature Row */}
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr',
                      py: 2,
                      borderBottom: idx < filteredFeatures.length - 1 ? '1px solid' : 'none',
                      borderColor: 'divider',
                      alignItems: 'center',
                      gap: 2,
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      {feature.subFeatures && (
                        <ChevronRightIcon
                          onClick={() => handleSubFeatureToggle(feature.name)}
                          sx={{
                            cursor: 'pointer',
                            fontSize: 20,
                            transition: 'transform 0.2s',
                            transform: expandedSubFeatures.includes(feature.name) ? 'rotate(90deg)' : 'rotate(0deg)',
                          }}
                        />
                      )}
                      <Typography variant="body2" sx={{ ml: feature.subFeatures ? 0 : 3 }}>
                        {feature.name}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                      {renderFeatureValue(feature.starter)}
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                      {renderFeatureValue(feature.professional)}
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                      {renderFeatureValue(feature.organization)}
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                      {renderFeatureValue(feature.enterprise)}
                    </Box>
                  </Box>

                  {/* Sub-features */}
                  {feature.subFeatures && expandedSubFeatures.includes(feature.name) && (
                    <Box sx={{ bgcolor: '#F9FAFB', py: 1 }}>
                      {feature.subFeatures.map((subFeature, subIdx) => (
                        <Box
                          key={subIdx}
                          sx={{
                            display: 'grid',
                            gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr',
                            py: 1.5,
                            px: 2,
                            alignItems: 'center',
                            gap: 2,
                          }}
                        >
                          <Typography variant="body2" sx={{ fontSize: '13px', color: 'text.secondary', ml: 5 }}>
                            {subFeature.name}
                          </Typography>
                          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                            {renderFeatureValue(subFeature.starter)}
                          </Box>
                          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                            {renderFeatureValue(subFeature.professional)}
                          </Box>
                          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                            {renderFeatureValue(subFeature.organization)}
                          </Box>
                          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                            {renderFeatureValue(subFeature.enterprise)}
                          </Box>
                        </Box>
                      ))}
                    </Box>
                  )}
                </Box>
              ))}
            </AccordionDetails>
          </Accordion>
        );
      })}
    </Container>
  );
}