import { DiscoveryItem, DiscoveryCategory } from '@/types';

/**
 * Curated archive of verified, landmark AI research papers, model milestones,
 * and technical publications with real external source links.
 * This is intentionally presented as a curated reference archive rather than
 * a simulated live news ticker.
 */
export const DISCOVERIES: DiscoveryItem[] = [
  {
    id: 'attention-2017',
    title: 'Attention Is All You Need — The Transformer Architecture',
    summary:
      'Introduced self-attention without recurrence or convolution, establishing the architectural blueprint behind modern large language, vision, and multimodal foundation models.',
    date: '2017-06-12',
    source: 'arXiv / Google Research',
    url: 'https://arxiv.org/abs/1706.03762',
    category: 'Research Papers',
    significance: 'Landmark',
    tags: ['Transformers', 'Self-Attention', 'NLP'],
  },
  {
    id: 'alphafold2-2021',
    title: 'AlphaFold 2: Highly Accurate Protein Structure Prediction',
    summary:
      'DeepMind demonstrated atomic-level protein folding prediction from amino acid sequences, later earning Demis Hassabis and John Jumper a share of the 2024 Nobel Prize in Chemistry.',
    date: '2021-07-15',
    source: 'Nature / Google DeepMind',
    url: 'https://www.nature.com/articles/s41586-021-03819-2',
    category: 'Breakthroughs',
    significance: 'Landmark',
    tags: ['Biology', 'Deep Learning', 'Scientific AI'],
  },
  {
    id: 'clip-2021',
    title: 'CLIP: Contrastive Language–Image Pre-Training',
    summary:
      'Aligned image and text representations using 400M noisy web pairs, enabling strong zero-shot visual recognition and guiding text-to-image generation systems.',
    date: '2021-02-26',
    source: 'arXiv / OpenAI',
    url: 'https://arxiv.org/abs/2103.00020',
    category: 'Research Papers',
    significance: 'Landmark',
    tags: ['Multimodal', 'Vision', 'Zero-Shot'],
  },
  {
    id: 'react-2022',
    title: 'ReAct: Synergizing Reasoning and Acting in Language Models',
    summary:
      'Formalized interleaving explicit reasoning traces with external tool calls, laying the practical foundation for modern agentic AI workflows and grounded verification.',
    date: '2022-10-06',
    source: 'arXiv / Princeton & Google',
    url: 'https://arxiv.org/abs/2210.03629',
    category: 'Research Papers',
    significance: 'Major',
    tags: ['Agents', 'Tool Use', 'Reasoning'],
  },
  {
    id: 'dreamerv3-2023',
    title: 'DreamerV3: Mastering Diverse Domains Through World Models',
    summary:
      'Showed a single model-based reinforcement learning algorithm learning from visual pixels across diverse control tasks—including collecting diamonds in Minecraft without human data.',
    date: '2023-01-10',
    source: 'arXiv / Google DeepMind',
    url: 'https://arxiv.org/abs/2301.04104',
    category: 'Breakthroughs',
    significance: 'Major',
    tags: ['World Models', 'Reinforcement Learning', 'Planning'],
  },
  {
    id: 'sam-2023',
    title: 'Segment Anything (SAM): Promptable Image Segmentation',
    summary:
      'Released a foundation vision model and SA-1B dataset (1B+ masks) capable of zero-shot object segmentation from clicks, boxes, or text prompts.',
    date: '2023-04-05',
    source: 'arXiv / Meta AI',
    url: 'https://arxiv.org/abs/2304.02643',
    category: 'Model Releases',
    significance: 'Major',
    tags: ['Computer Vision', 'Segmentation', 'Open Weights'],
  },
  {
    id: 'rt2-2023',
    title: 'RT-2: Vision-Language-Action Models for Generalist Robotics',
    summary:
      'Transferred web-scale vision-language knowledge directly into robotic trajectory tokens, allowing arms to interpret novel semantic instructions in physical rooms.',
    date: '2023-07-28',
    source: 'arXiv / Google DeepMind',
    url: 'https://arxiv.org/abs/2307.15818',
    category: 'Robotics & Physical AI',
    significance: 'Major',
    tags: ['Robotics', 'VLA', 'Embodied AI'],
  },
  {
    id: 'gaussian-splatting-2023',
    title: '3D Gaussian Splatting for Real-Time Radiance Field Rendering',
    summary:
      'Replaced slow volumetric ray-marching with rasterizable anisotropic 3D Gaussians, enabling photorealistic real-time 3D scene capture and spatial computing.',
    date: '2023-08-08',
    source: 'arXiv / Inria & MPII',
    url: 'https://arxiv.org/abs/2308.04079',
    category: 'Breakthroughs',
    significance: 'Major',
    tags: ['Spatial Computing', '3D Reconstruction', 'Graphics'],
  },
  {
    id: 'speech-bci-2023',
    title: 'High-Performance Speech Neuroprosthesis Decoding',
    summary:
      'Demonstrated intracortical brain-computer interface decoding of attempted speech at roughly 62 words per minute for a participant with ALS using RNNs and language models.',
    date: '2023-08-23',
    source: 'Nature / Stanford Medicine',
    url: 'https://www.nature.com/articles/s41586-023-06377-x',
    category: 'Breakthroughs',
    significance: 'Landmark',
    tags: ['BCI', 'Neuroscience', 'Accessibility'],
  },
  {
    id: 'gemini-2023',
    title: 'Gemini: Native Multimodal Model Family',
    summary:
      'Introduced natively multimodal foundation models trained across text, images, audio, video, and code from the ground up rather than stitching separate adapters together.',
    date: '2023-12-06',
    source: 'arXiv / Google DeepMind',
    url: 'https://arxiv.org/abs/2312.11805',
    category: 'Model Releases',
    significance: 'Major',
    tags: ['Multimodal', 'Foundation Models', 'Benchmarks'],
  },
  {
    id: 'interp-2024',
    title: 'Scaling Monosemanticity: Extracting Interpretable Features from LLMs',
    summary:
      'Applied sparse autoencoders to identify millions of human-interpretable concepts inside production-scale transformers, advancing mechanistic interpretability.',
    date: '2024-05-21',
    source: 'Transformer Circuits / Anthropic',
    url: 'https://www.anthropic.com/research/mapping-mind-language-model',
    category: 'Research Papers',
    significance: 'Major',
    tags: ['Interpretability', 'Safety', 'Mechanistic'],
  },
  {
    id: 'eu-ai-act-2024',
    title: 'EU Artificial Intelligence Act Enters Into Force',
    summary:
      'Established the world’s first comprehensive risk-tiered statutory framework for artificial intelligence, introducing obligations for high-risk and general-purpose models.',
    date: '2024-08-01',
    source: 'European Commission',
    url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai',
    category: 'Industry Standards',
    significance: 'Landmark',
    tags: ['Governance', 'Policy', 'Safety Standards'],
  },
  {
    id: 'alphaqubit-2024',
    title: 'AlphaQubit: AI Error Decoding for Quantum Processors',
    summary:
      'Trained a recurrent transformer decoder to detect and correct errors on Google’s Sycamore quantum processor with higher accuracy than standard algorithmic decoders.',
    date: '2024-11-20',
    source: 'Nature / Google DeepMind',
    url: 'https://deepmind.google/discover/blog/alphaqubit-tackles-one-of-quantum-computings-biggest-challenges/',
    category: 'Breakthroughs',
    significance: 'Major',
    tags: ['Quantum AI', 'Error Correction', 'Hardware'],
  },
  {
    id: 'mcp-2024',
    title: 'Model Context Protocol (MCP) Open Standard',
    summary:
      'Published an open protocol standardizing how AI assistants and agents connect cleanly to external data sources, developer tools, and enterprise repositories.',
    date: '2024-11-25',
    source: 'Model Context Protocol / Anthropic',
    url: 'https://modelcontextprotocol.io/',
    category: 'Industry Standards',
    significance: 'Notable',
    tags: ['Agents', 'Standards', 'Interoperability'],
  },
  {
    id: 'open-x-embodiment',
    title: 'Open X-Embodiment: Robotic Learning Datasets & RT-X Models',
    summary:
      'A multi-institution collaboration pooling trajectories from 22 different robot morphologies to demonstrate positive cross-embodiment transfer in physical manipulation.',
    date: '2023-10-05',
    source: 'arXiv / Open X-Embodiment Collaboration',
    url: 'https://arxiv.org/abs/2310.08864',
    category: 'Robotics & Physical AI',
    significance: 'Major',
    tags: ['Robotics', 'Open Data', 'Generalization'],
  },
  {
    id: 'deepseek-r1-2025',
    title: 'DeepSeek-R1: Incentivizing Reasoning via Reinforcement Learning',
    summary:
      'Demonstrated open-weight language models developing emergent chain-of-thought verification and self-reflection behaviors primarily through large-scale RL.',
    date: '2025-01-22',
    source: 'arXiv / DeepSeek-AI',
    url: 'https://arxiv.org/abs/2501.12948',
    category: 'Model Releases',
    significance: 'Major',
    tags: ['Reasoning', 'RL', 'Open Weights'],
  },
];

export const DISCOVERY_CATEGORIES: ('All' | DiscoveryCategory)[] = [
  'All',
  'Research Papers',
  'Model Releases',
  'Robotics & Physical AI',
  'Breakthroughs',
  'Industry Standards',
];
