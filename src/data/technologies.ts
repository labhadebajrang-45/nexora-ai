import { Technology } from '@/types';

export const TECHNOLOGIES: Technology[] = [
  {
    id: 'generative-ai',
    slug: 'generative-ai',
    name: 'Generative AI',
    shortName: 'Gen AI',
    tagline: 'Synthesizing text, imagery, code, audio, and structured media from learned distributions.',
    category: 'Foundation & Reasoning',
    maturity: 'Production',
    accentColor: '#00f0ff',
    summary:
      'Generative AI models learn the underlying statistical structure of large datasets so they can produce original outputs—prose, source code, images, music, and synthetic data—guided by user prompts.',
    explanations: {
      beginner:
        'Instead of only sorting or labeling things, Generative AI learns patterns from huge collections of examples (books, images, code) and creates brand-new content that fits what you ask for.',
      intermediate:
        'Modern generative systems rely on architectures like Transformers (for autoregressive sequence prediction) and Diffusion Models (which iteratively denoise random noise into coherent images or audio), often aligned with human preferences via RLHF or DPO.',
      advanced:
        'Generative models approximate a complex data distribution p(x) or conditional distribution p(x|c). Autoregressive LLMs factorize joint probability via the chain rule using causal multi-head self-attention, while score-based diffusion and flow-matching models invert a forward stochastic differential equation from noise to the data manifold.',
    },
    howItWorks: [
      {
        step: '01',
        title: 'Tokenization & Representation',
        detail: 'Raw inputs (text, pixels, waveforms) are converted into discrete tokens or continuous latent vectors.',
      },
      {
        step: '02',
        title: 'Pre-training at Scale',
        detail: 'Neural networks learn probability distributions by predicting masked tokens, next tokens, or denoising targets across vast corpora.',
      },
      {
        step: '03',
        title: 'Alignment & Fine-Tuning',
        detail: 'Supervised fine-tuning and preference optimization (RLHF/DPO) steer models toward helpful, accurate, and safe outputs.',
      },
      {
        step: '04',
        title: 'Conditional Sampling',
        detail: 'At inference time, prompts condition generation while decoding parameters (temperature, top-p, CFG) control creativity vs. determinism.',
      },
    ],
    keyConcepts: [
      { term: 'Autoregression', definition: 'Generating output sequentially where each new token depends on previously generated tokens.' },
      { term: 'Diffusion & Flow Matching', definition: 'Iterative refinement techniques that transform Gaussian noise into high-resolution media.' },
      { term: 'Latent Space', definition: 'A compressed mathematical coordinate space where semantically similar concepts cluster together.' },
      { term: 'RLHF / DPO', definition: 'Post-training methods that align model outputs with human ratings and safety constraints.' },
    ],
    applications: [
      'Software synthesis, code refactoring, and automated test generation',
      'Scientific hypothesis brainstorming and literature synthesis',
      'Concept art, storyboarding, and procedural 3D texture creation',
      'Conversational tutoring, translation, and document summarization',
    ],
    advantages: [
      'Accelerates drafting, prototyping, and creative exploration across disciplines',
      'Generalizes across tasks through natural language instructions (zero/few-shot)',
      'Lowers technical barriers for writing code, queries, and structured workflows',
    ],
    limitations: [
      'Can produce fluent but factually incorrect outputs (hallucinations)',
      'Training requires substantial compute, energy, and carefully curated datasets',
      'Sensitive to prompt phrasing and can reflect biases present in training data',
    ],
    industryUseCases: [
      { industry: 'Software Engineering', useCase: 'IDE copilots, PR reviews, and legacy codebase migrations.' },
      { industry: 'Pharmaceuticals', useCase: 'De novo molecular generation for candidate drug discovery.' },
      { industry: 'Media & Design', useCase: 'Rapid visualization, voice localization, and interactive prototyping.' },
    ],
    relatedIds: ['multimodal-ai', 'nlp', 'agentic-ai', 'neural-networks'],
    resources: [
      { title: 'Attention Is All You Need', source: 'arXiv / Vaswani et al. (2017)', url: 'https://arxiv.org/abs/1706.03762', type: 'Paper' },
      { title: 'Denoising Diffusion Probabilistic Models', source: 'arXiv / Ho et al. (2020)', url: 'https://arxiv.org/abs/2006.11239', type: 'Paper' },
      { title: 'Generative AI for Beginners', source: 'Microsoft Learn / GitHub', url: 'https://github.com/microsoft/generative-ai-for-beginners', type: 'Course' },
    ],
    planet: {
      orbitRadius: 9,
      orbitSpeed: 0.14,
      orbitInclination: 0.08,
      initialAngle: 0.2,
      size: 1.55,
      color: '#00f0ff',
      secondaryColor: '#0284c7',
      emissive: '#00a8c5',
      hasRing: true,
      ringColor: '#38bdf8',
      moons: 2,
      surfaceStyle: 'plasma',
      rotationSpeed: 0.32,
    },
  },
  {
    id: 'agentic-ai',
    slug: 'agentic-ai',
    name: 'Agentic AI',
    shortName: 'Agentic AI',
    tagline: 'Autonomous goal-driven systems that plan, call tools, verify outcomes, and iterate.',
    category: 'Foundation & Reasoning',
    maturity: 'Rapidly Maturing',
    accentColor: '#38bdf8',
    summary:
      'Agentic AI extends foundation models with reasoning loops, external tools, memory, and feedback signals—enabling software to break complex objectives into sub-tasks and execute them across real environments.',
    explanations: {
      beginner:
        'A regular chatbot answers a single question and stops. An AI agent takes a goal—like "research three laptops and compare battery life"—makes a checklist, uses tools like a browser or calculator, checks its own work, and finishes the job.',
      intermediate:
        'Agents combine an LLM planner with structured tool calling (APIs, code sandboxes, vector databases), short- and long-term memory, and orchestration patterns such as ReAct (Reason + Act) or plan-and-execute loops.',
      advanced:
        'Agentic architectures formulate sequential decision processes over partially observable environments using language models as parameterized policies. Reliability hinges on constrained decoding for tool schemas, deterministic verification harnesses, state checkpointing, and bounded error-recovery policies.',
    },
    howItWorks: [
      {
        step: '01',
        title: 'Goal Parsing & Decomposition',
        detail: 'The planner interprets the user objective, constraints, and success criteria to build an ordered task graph.',
      },
      {
        step: '02',
        title: 'Tool Selection & Invocation',
        detail: 'Structured function calls invoke calculators, search indices, APIs, or code execution sandboxes.',
      },
      {
        step: '03',
        title: 'Observation & Memory Update',
        detail: 'Tool outputs are appended to working memory so the agent updates its beliefs and handles exceptions.',
      },
      {
        step: '04',
        title: 'Verification & Termination',
        detail: 'A critic step checks constraints or runs automated tests before presenting the final artifact or escalating to a human.',
      },
    ],
    keyConcepts: [
      { term: 'ReAct Loop', definition: 'Interleaving explicit reasoning traces with executable actions and environment observations.' },
      { term: 'Function / Tool Calling', definition: 'Constraining model output to typed JSON schemas so software can safely invoke external APIs.' },
      { term: 'Multi-Agent Orchestration', definition: 'Coordinating specialized sub-agents (planner, researcher, coder, reviewer) with scoped permissions.' },
      { term: 'Human-in-the-Loop', definition: 'Checkpoints where sensitive or irreversible actions require explicit human confirmation.' },
    ],
    applications: [
      'Autonomous coding agents that read repositories, patch bugs, and run test suites',
      'Enterprise workflow automation across tickets, CRM records, and analytics',
      'Deep research assistants synthesizing multi-source citations into structured reports',
      'Automated security triage and cloud incident investigation',
    ],
    advantages: [
      'Completes multi-step workflows instead of returning static advice',
      'Reduces hallucination by grounding answers in live tool results and tests',
      'Scales complex operational processes with auditable execution traces',
    ],
    limitations: [
      'Compounding error rates over long horizons if intermediate checks are weak',
      'Security risks such as prompt injection and excessive tool permissions',
      'Higher latency and inference cost due to iterative reasoning loops',
    ],
    industryUseCases: [
      { industry: 'DevOps & Engineering', useCase: 'CI/CD triage agents diagnosing build failures and proposing minimal diffs.' },
      { industry: 'Customer Operations', useCase: 'Policy-aware resolution agents updating orders via verified backend APIs.' },
      { industry: 'Scientific Labs', useCase: 'Literature review and experiment-scheduling pipelines.' },
    ],
    relatedIds: ['generative-ai', 'nlp', 'agi-research', 'robotics-physical-ai'],
    resources: [
      { title: 'ReAct: Synergizing Reasoning and Acting in Language Models', source: 'arXiv / Yao et al. (2022)', url: 'https://arxiv.org/abs/2210.03629', type: 'Paper' },
      { title: 'Building Effective Agents', source: 'Anthropic Engineering', url: 'https://www.anthropic.com/research/building-effective-agents', type: 'Guide' },
    ],
    planet: {
      orbitRadius: 12.2,
      orbitSpeed: 0.11,
      orbitInclination: -0.1,
      initialAngle: 1.4,
      size: 1.25,
      color: '#38bdf8',
      secondaryColor: '#6366f1',
      emissive: '#0284c7',
      moons: 3,
      surfaceStyle: 'grid',
      rotationSpeed: 0.42,
    },
  },
  {
    id: 'computer-vision',
    slug: 'computer-vision',
    name: 'Computer Vision',
    shortName: 'Vision',
    tagline: 'Teaching machines to parse pixels into geometry, semantics, motion, and depth.',
    category: 'Perception & Embodiment',
    maturity: 'Production',
    accentColor: '#22d3ee',
    summary:
      'Computer Vision enables software to analyze images and video streams—detecting objects, segmenting scenes, estimating 3D depth, reading documents, and tracking human motion in real time.',
    explanations: {
      beginner:
        'Computer Vision gives computers the ability to "see." By examining millions of colored dots (pixels), models spot patterns like edges, shapes, and textures to recognize faces, road signs, or medical scans.',
      intermediate:
        'Classic vision uses mathematical filters (like Sobel edge operators). Modern systems use Convolutional Neural Networks (CNNs) and Vision Transformers (ViTs) trained on large labeled or self-supervised image datasets.',
      advanced:
        'Visual representation learning spans hierarchical spatial inductive biases in CNNs, patch-based global self-attention in ViTs, and contrastive or masked self-supervision (CLIP, DINOv2). Downstream heads solve classification, dense semantic/instance segmentation, optical flow, and monocular depth estimation.',
    },
    howItWorks: [
      {
        step: '01',
        title: 'Sensor Capture & Preprocessing',
        detail: 'Frames are normalized, resized, and color-balanced to reduce lighting and sensor noise.',
      },
      {
        step: '02',
        title: 'Feature Extraction',
        detail: 'Convolutional kernels or patch embeddings detect edges, gradients, corners, and mid-level textures.',
      },
      {
        step: '03',
        title: 'Hierarchical Representation',
        detail: 'Deep layers compose primitives into semantic parts and full object hypotheses with spatial coordinates.',
      },
      {
        step: '04',
        title: 'Task Head & Post-Processing',
        detail: 'Outputs produce class probabilities, bounding boxes (with NMS), pixel masks, or 3D pose skeletons.',
      },
    ],
    keyConcepts: [
      { term: 'Edge & Gradient Kernels', definition: 'Convolution filters such as Sobel operators that highlight intensity changes in an image.' },
      { term: 'Semantic Segmentation', definition: 'Assigning a class label (road, sky, pedestrian) to every individual pixel.' },
      { term: 'Vision Transformer (ViT)', definition: 'Divides images into fixed patches and processes them with self-attention layers.' },
      { term: 'Object Detection', definition: 'Localizing multiple objects simultaneously with bounding boxes and confidence scores.' },
    ],
    applications: [
      'Medical radiology screening for retinal, pulmonary, and tumor anomalies',
      'Autonomous vehicle lane keeping, obstacle tracking, and traffic-sign recognition',
      'Industrial defect inspection on high-speed manufacturing lines',
      'Precision agriculture monitoring crop stress and irrigation via drones',
    ],
    advantages: [
      'Operates continuously at millisecond latencies on edge hardware',
      'Scales visual quality inspection beyond human fatigue limits',
      'Unlocks rich geometric and semantic context from inexpensive cameras',
    ],
    limitations: [
      'Vulnerable to domain shifts (fog, glare, unusual camera angles)',
      'Adversarial perturbations can fool classifiers with imperceptible noise',
      'Raises privacy and surveillance concerns requiring strict governance',
    ],
    industryUseCases: [
      { industry: 'Healthcare', useCase: 'Assisting pathologists with cell counting and triage prioritization.' },
      { industry: 'Manufacturing', useCase: 'Detecting micro-fractures on circuit boards and turbine blades.' },
      { industry: 'Logistics', useCase: 'Automated parcel dimensioning, barcode reading, and dock safety.' },
    ],
    relatedIds: ['robotics-physical-ai', 'multimodal-ai', 'spatial-computing', 'world-models'],
    resources: [
      { title: 'An Image is Worth 16x16 Words (ViT)', source: 'arXiv / Dosovitskiy et al. (2020)', url: 'https://arxiv.org/abs/2010.11929', type: 'Paper' },
      { title: 'Segment Anything (SAM)', source: 'arXiv / Kirillov et al. (2023)', url: 'https://arxiv.org/abs/2304.02643', type: 'Paper' },
      { title: 'CS231n: Deep Learning for Computer Vision', source: 'Stanford University', url: 'https://cs231n.stanford.edu/', type: 'Course' },
    ],
    planet: {
      orbitRadius: 15.5,
      orbitSpeed: 0.088,
      orbitInclination: 0.14,
      initialAngle: 2.35,
      size: 1.35,
      color: '#22d3ee',
      secondaryColor: '#0ea5e9',
      emissive: '#0891b2',
      hasRing: true,
      ringColor: '#67e8f9',
      surfaceStyle: 'crystalline',
      rotationSpeed: 0.25,
    },
  },
  {
    id: 'robotics-physical-ai',
    slug: 'robotics-physical-ai',
    name: 'Robotics & Physical AI',
    shortName: 'Robotics',
    tagline: 'Embodied intelligence connecting perception, reasoning, and agile physical actuation.',
    category: 'Perception & Embodiment',
    maturity: 'Rapidly Maturing',
    accentColor: '#818cf8',
    summary:
      'Physical AI fuses sensors, foundation models, and control loops so robots can navigate unstructured rooms, manipulate deformable objects, and collaborate safely beside people.',
    explanations: {
      beginner:
        'Robotics & Physical AI gives smart software a physical body—like warehouse arms, delivery rovers, or humanoid assistants—so it can see the room, decide how to move, and carefully pick up real objects.',
      intermediate:
        'Robots rely on perception stacks (cameras, LiDAR, tactile sensors), state estimation (SLAM), reinforcement learning trained in physics simulators (Sim2Real), and Vision-Language-Action (VLA) policies for generalizable control.',
      advanced:
        'Embodied control combines whole-body model predictive control (MPC) and impedance control with learned visuomotor policies (e.g., diffusion policies and VLA transformers). Domain randomization and differentiable physics bridges the simulation-to-reality gap for dexterous manipulation and dynamic locomotion.',
    },
    howItWorks: [
      {
        step: '01',
        title: 'Multimodal Sensing',
        detail: 'Cameras, depth sensors, IMUs, and tactile fingertips stream synchronized observations of the environment.',
      },
      {
        step: '02',
        title: 'State Estimation & Mapping',
        detail: 'SLAM and pose estimators localize the robot and track nearby obstacles and graspable targets.',
      },
      {
        step: '03',
        title: 'Policy & Trajectory Planning',
        detail: 'VLA models or reinforcement-learning controllers compute collision-free motion and force targets.',
      },
      {
        step: '04',
        title: 'Actuation & Safety Loop',
        detail: 'High-frequency motor controllers apply torques while enforcing force limits and emergency stops.',
      },
    ],
    keyConcepts: [
      { term: 'Sim-to-Real Transfer', definition: 'Training control policies in randomized virtual physics before deploying on physical hardware.' },
      { term: 'Vision-Language-Action (VLA)', definition: 'Models that map camera views and language commands directly to robotic joint actions.' },
      { term: 'SLAM', definition: 'Simultaneous Localization and Mapping—building a map while tracking position inside it.' },
      { term: 'Tactile Feedback', definition: 'Measuring force, slip, and texture at end-effectors for delicate manipulation.' },
    ],
    applications: [
      'Warehouse picking, palletizing, and autonomous mobile fulfillment',
      'Surgical robotics providing tremor-filtered precision assistance',
      'Inspection quadrupeds navigating hazardous industrial or disaster sites',
      'Assistive home robots supporting mobility and elder care research',
    ],
    advantages: [
      'Performs repetitive, strenuous, or hazardous tasks with consistent precision',
      'Learned policies adapt better to clutter than rigid scripted automation',
      'Enables 24/7 operation in constrained environments',
    ],
    limitations: [
      'Real-world physics (slip, cables, soft cloth) remains hard to simulate perfectly',
      'Battery energy density, actuator cost, and mechanical wear limit uptime',
      'Physical safety certification requires rigorous testing around humans',
    ],
    industryUseCases: [
      { industry: 'Logistics', useCase: 'Dynamic bin picking across thousands of irregular SKU shapes.' },
      { industry: 'Energy & Utilities', useCase: 'Autonomous substation inspection and leak detection.' },
      { industry: 'Healthcare', useCase: 'Robotic-assisted minimally invasive laparoscopic procedures.' },
    ],
    relatedIds: ['computer-vision', 'world-models', 'agentic-ai', 'spatial-computing'],
    resources: [
      { title: 'RT-2: Vision-Language-Action Models', source: 'arXiv / Google DeepMind (2023)', url: 'https://arxiv.org/abs/2307.15818', type: 'Paper' },
      { title: 'ROS 2 Documentation', source: 'Open Robotics', url: 'https://docs.ros.org/', type: 'Documentation' },
    ],
    planet: {
      orbitRadius: 19,
      orbitSpeed: 0.072,
      orbitInclination: -0.15,
      initialAngle: 3.4,
      size: 1.4,
      color: '#818cf8',
      secondaryColor: '#312e81',
      emissive: '#4f46e5',
      moons: 2,
      surfaceStyle: 'metallic',
      rotationSpeed: 0.28,
    },
  },
  {
    id: 'multimodal-ai',
    slug: 'multimodal-ai',
    name: 'Multimodal AI',
    shortName: 'Multimodal',
    tagline: 'Unified architectures reasoning natively across text, images, audio, video, and code.',
    category: 'Foundation & Reasoning',
    maturity: 'Production',
    accentColor: '#a855f7',
    summary:
      'Multimodal AI breaks down the silos between senses by embedding language, vision, audio, and structured signals inside a single shared representation space.',
    explanations: {
      beginner:
        'Humans learn using sight, hearing, and reading all at once. Multimodal AI does something similar—it can look at a photo, listen to a voice note, and read a PDF together to answer one question.',
      intermediate:
        'Modality-specific encoders (or native tokenizers) project images, audio spectrograms, and text into compatible embedding sequences processed jointly by a Transformer backbone via cross-attention or unified self-attention.',
      advanced:
        'Early-fusion native multimodal models tokenize discrete visual, acoustic, and textual streams into a single sequence objective, enabling emergent cross-modal reasoning without bottlenecked caption adapters. Contrastive pre-training (e.g., InfoNCE loss) aligns heterogeneous manifolds.',
    },
    howItWorks: [
      {
        step: '01',
        title: 'Modality Encoding',
        detail: 'Images split into patches, audio becomes spectrograms or codec tokens, and text turns into subword tokens.',
      },
      {
        step: '02',
        title: 'Shared Embedding Alignment',
        detail: 'Projection layers map all modalities into a unified vector dimensionality with positional metadata.',
      },
      {
        step: '03',
        title: 'Cross-Modal Attention',
        detail: 'Attention heads connect spoken words, visual regions, and textual context simultaneously.',
      },
      {
        step: '04',
        title: 'Unified Decoding',
        detail: 'Depending on architecture, output heads emit text, speech, bounding coordinates, or generated imagery.',
      },
    ],
    keyConcepts: [
      { term: 'Contrastive Alignment', definition: 'Pulling matched pairs (image + caption) together while pushing mismatched pairs apart.' },
      { term: 'Early vs. Late Fusion', definition: 'Joining modalities inside raw token layers versus combining separate encoder outputs.' },
      { term: 'Cross-Attention', definition: 'Allowing tokens in one modality (text) to attend selectively to regions in another (image).' },
      { term: 'Native Tokenization', definition: 'Representing audio, video frames, and text in one unified vocabulary.' },
    ],
    applications: [
      'Real-time visual assistance describing surroundings for blind and low-vision users',
      'Video understanding, highlight extraction, and automated accessibility captions',
      'Multimodal document parsing over charts, blueprints, and handwritten notes',
      'Natural low-latency voice assistants reacting to tone and visual cues',
    ],
    advantages: [
      'Captures context lost when forcing images or audio through text-only summaries',
      'Enables richer human-computer interfaces beyond typing',
      'Improves grounding by corroborating information across signals',
    ],
    limitations: [
      'Significantly larger memory and context-window demands for long video streams',
      'Cross-modal hallucinations remain difficult to benchmark comprehensively',
      'Requires balanced multilingual and multi-sensory training datasets',
    ],
    industryUseCases: [
      { industry: 'Accessibility', useCase: 'Live camera narration and contextual Q&A on mobile devices.' },
      { industry: 'Finance & Legal', useCase: 'Reading scanned tables, signatures, and embedded plots without brittle OCR.' },
      { industry: 'Education', useCase: 'Inspecting handwritten math work and explaining the exact step needing revision.' },
    ],
    relatedIds: ['generative-ai', 'computer-vision', 'nlp', 'spatial-computing'],
    resources: [
      { title: 'Learning Transferable Visual Models From Natural Language Supervision (CLIP)', source: 'arXiv / Radford et al. (2021)', url: 'https://arxiv.org/abs/2103.00020', type: 'Paper' },
      { title: 'Gemini: A Family of Highly Capable Multimodal Models', source: 'arXiv / Google DeepMind (2023)', url: 'https://arxiv.org/abs/2312.11805', type: 'Paper' },
    ],
    planet: {
      orbitRadius: 22.3,
      orbitSpeed: 0.06,
      orbitInclination: 0.06,
      initialAngle: 4.5,
      size: 1.5,
      color: '#a855f7',
      secondaryColor: '#00f0ff',
      emissive: '#7e22ce',
      hasRing: true,
      ringColor: '#c084fc',
      surfaceStyle: 'nebula',
      rotationSpeed: 0.22,
    },
  },
  {
    id: 'neural-networks',
    slug: 'neural-networks',
    name: 'Neural Networks',
    shortName: 'Neural Nets',
    tagline: 'Layered mathematical graphs that learn representations directly from data via gradients.',
    category: 'Foundation & Reasoning',
    maturity: 'Production',
    accentColor: '#06b6d4',
    summary:
      'Artificial neural networks are the foundational engine of modern deep learning—composed of interconnected weighted units that approximate complex functions through iterative gradient descent.',
    explanations: {
      beginner:
        'Imagine thousands of tiny dimmer switches connected in layers. You show the network an example, measure how far off its guess was, and gently nudge every switch so next time its guess gets closer to the truth.',
      intermediate:
        'Each neuron computes a weighted sum of inputs plus a bias, then passes the result through a non-linear activation (ReLU, GELU, Tanh). Backpropagation applies the chain rule to compute gradients of a loss function with respect to every parameter.',
      advanced:
        'By the Universal Approximation Theorem, even shallow networks with non-polynomial activations approximate continuous functions on compact subsets. Deep architectures achieve exponential compositional efficiency; stability relies on normalization (LayerNorm/RMSNorm), residual skip connections, adaptive optimizers (AdamW), and careful variance-preserving initialization.',
    },
    howItWorks: [
      {
        step: '01',
        title: 'Forward Propagation',
        detail: 'Input vectors traverse layers of matrix multiplications, biases, and non-linear activations to yield predictions.',
      },
      {
        step: '02',
        title: 'Loss Computation',
        detail: 'An objective function (e.g., cross-entropy or MSE) quantifies prediction error against target labels.',
      },
      {
        step: '03',
        title: 'Backpropagation',
        detail: 'Reverse-mode automatic differentiation computes exact partial derivatives layer by layer using the chain rule.',
      },
      {
        step: '04',
        title: 'Parameter Update',
        detail: 'Optimizers like SGD or AdamW adjust weights opposite the gradient to minimize loss over repeated batches.',
      },
    ],
    keyConcepts: [
      { term: 'Activation Function', definition: 'Non-linearity (ReLU, Sigmoid, Tanh, GELU) allowing networks to model curved decision boundaries.' },
      { term: 'Backpropagation', definition: 'Efficient algorithm for computing error gradients with respect to every weight in a network.' },
      { term: 'Residual Connection', definition: 'Shortcut paths allowing gradients to flow smoothly through very deep networks.' },
      { term: 'Regularization', definition: 'Techniques like dropout and weight decay that reduce overfitting on training data.' },
    ],
    applications: [
      'Core backbone behind speech recognition, translation, and vision models',
      'Fraud scoring, anomaly detection, and credit risk modeling',
      'Scientific surrogate modeling for weather, fluid dynamics, and protein folding',
      'Recommendation engines powering search, media, and e-commerce',
    ],
    advantages: [
      'Learns hierarchical features automatically without brittle hand-engineered rules',
      'Naturally parallelizable on GPUs, TPUs, and specialized neural accelerators',
      'Flexible architecture adapts to tables, sequences, graphs, images, and audio',
    ],
    limitations: [
      'Internal weights are difficult to interpret directly (mechanistic interpretability is active research)',
      'Requires large amounts of data and tuning to avoid overfitting',
      'Sensitive to distribution shifts between training and deployment data',
    ],
    industryUseCases: [
      { industry: 'Meteorology', useCase: 'Graph neural networks generating global weather forecasts in minutes.' },
      { industry: 'Bioinformatics', useCase: 'Predicting 3D protein structures from amino acid sequences.' },
      { industry: 'Cybersecurity', useCase: 'Real-time intrusion detection across anomalous network traffic patterns.' },
    ],
    relatedIds: ['generative-ai', 'computer-vision', 'nlp', 'quantum-ai'],
    resources: [
      { title: 'Neural Networks and Deep Learning', source: 'Michael Nielsen (Free Online Book)', url: 'http://neuralnetworksanddeeplearning.com/', type: 'Guide' },
      { title: '3Blue1Brown: Neural Networks Series', source: '3Blue1Brown', url: 'https://www.3blue1brown.com/topics/neural-networks', type: 'Course' },
      { title: 'Deep Learning (Goodfellow, Bengio, Courville)', source: 'MIT Press', url: 'https://www.deeplearningbook.org/', type: 'Guide' },
    ],
    planet: {
      orbitRadius: 6.2,
      orbitSpeed: 0.2,
      orbitInclination: -0.04,
      initialAngle: 5.2,
      size: 1.05,
      color: '#06b6d4',
      secondaryColor: '#3b82f6',
      emissive: '#0e7490',
      moons: 1,
      surfaceStyle: 'grid',
      rotationSpeed: 0.5,
    },
  },
  {
    id: 'nlp',
    slug: 'natural-language-processing',
    name: 'Natural Language Processing',
    shortName: 'NLP',
    tagline: 'Enabling computers to parse, interpret, translate, and generate human language.',
    category: 'Foundation & Reasoning',
    maturity: 'Production',
    accentColor: '#3b82f6',
    summary:
      'NLP sits at the intersection of linguistics and machine learning—powering search engines, semantic retrieval, translation, sentiment analysis, entity extraction, and conversational AI.',
    explanations: {
      beginner:
        'NLP helps computers understand human writing and speech—figuring out what words mean in context, translating between languages, spotting names and dates, or summarizing a long article.',
      intermediate:
        'Pipeline stages include tokenization, vector embeddings, contextual encoding (like BERT or RoBERTa), and sequence-to-sequence generation. Retrieval-Augmented Generation (RAG) pairs semantic vector search with LLMs for grounded answers.',
      advanced:
        'Modern NLP relies on subword tokenization (BPE/WordPiece/Unigram), dense bi-encoder retrieval with cosine similarity, cross-encoder reranking, and Transformer decoders employing rotary positional embeddings (RoPE) and FlashAttention for long-context scaling.',
    },
    howItWorks: [
      {
        step: '01',
        title: 'Tokenization & Normalization',
        detail: 'Text is segmented into subword units or lemmas and optionally filtered for punctuation and casing.',
      },
      {
        step: '02',
        title: 'Contextual Embedding',
        detail: 'Each token receives a vector representation informed by surrounding words via self-attention.',
      },
      {
        step: '03',
        title: 'Semantic Analysis / Retrieval',
        detail: 'Models classify intent, extract named entities, score sentiment, or retrieve matching passages.',
      },
      {
        step: '04',
        title: 'Synthesis & Grounding',
        detail: 'Downstream decoders compose coherent summaries, translations, or cited responses.',
      },
    ],
    keyConcepts: [
      { term: 'Tokenization', definition: 'Splitting text into words or subword pieces mapped to integer vocabulary IDs.' },
      { term: 'Embeddings', definition: 'Dense numerical vectors capturing semantic similarity between words, sentences, or documents.' },
      { term: 'RAG (Retrieval-Augmented Generation)', definition: 'Fetching verified external documents before generating an answer to ground facts.' },
      { term: 'Named Entity Recognition', definition: 'Identifying people, organizations, dates, and locations inside unstructured text.' },
    ],
    applications: [
      'Real-time multilingual translation and cross-lingual search',
      'Clinical note summarization and medical coding assistance',
      'Legal contract clause extraction and compliance auditing',
      'Voice interfaces, transcription, and customer feedback analytics',
    ],
    advantages: [
      'Unlocks structured insights from vast unstructured document archives',
      'Supports natural human interaction across dozens of world languages',
      'Improves search relevance far beyond exact keyword matching',
    ],
    limitations: [
      'Ambiguity, sarcasm, and cultural idioms remain subtle edge cases',
      'Low-resource languages often have far less high-quality training text',
      'Retrieval pipelines still depend on clean, up-to-date source corpora',
    ],
    industryUseCases: [
      { industry: 'Healthcare', useCase: 'Structuring physician dictations into electronic health record fields.' },
      { industry: 'Financial Services', useCase: 'Monitoring earnings transcripts and regulatory filings for risk signals.' },
      { industry: 'Support & Search', useCase: 'Hybrid lexical + vector search surfacing exact technical answers.' },
    ],
    relatedIds: ['generative-ai', 'agentic-ai', 'multimodal-ai', 'neural-networks'],
    resources: [
      { title: 'Speech and Language Processing (Jurafsky & Martin)', source: 'Stanford University', url: 'https://web.stanford.edu/~jurafsky/slp3/', type: 'Guide' },
      { title: 'Hugging Face NLP Course', source: 'Hugging Face', url: 'https://huggingface.co/learn/nlp-course', type: 'Course' },
    ],
    planet: {
      orbitRadius: 25.5,
      orbitSpeed: 0.05,
      orbitInclination: -0.07,
      initialAngle: 0.9,
      size: 1.28,
      color: '#3b82f6',
      secondaryColor: '#1d4ed8',
      emissive: '#2563eb',
      surfaceStyle: 'banded',
      rotationSpeed: 0.36,
    },
  },
  {
    id: 'quantum-ai',
    slug: 'quantum-computing-ai',
    name: 'Quantum Computing & AI',
    shortName: 'Quantum AI',
    tagline: 'Exploring hybrid quantum-classical algorithms and AI tools for fault-tolerant qubits.',
    category: 'Compute & Frontier',
    maturity: 'Exploratory',
    accentColor: '#c084fc',
    summary:
      'Quantum Computing & AI examines two linked directions: using quantum circuits to accelerate specific linear-algebra or optimization subroutines, and applying classical AI to calibrate, decode, and control noisy quantum hardware.',
    explanations: {
      beginner:
        'Regular computers use bits that are 0 or 1. Quantum computers use qubits that explore combinations of states at once. Scientists are testing both how quantum chips might help certain math problems and how AI can keep fragile qubits error-free.',
      intermediate:
        'Hybrid algorithms like VQE and QAOA pair parameterized quantum circuits with classical optimizers. Practically, some of today’s strongest near-term results come from classical AI decoders (such as AlphaQubit) correcting quantum errors in real time.',
      advanced:
        'Quantum machine learning studies quantum kernel methods, variational quantum circuits, and fault-tolerant subroutines under strict data-loading constraints (QRAM bottleneck). AI-for-quantum applies transformers and RL to syndrome decoding, pulse optimization, and circuit compilation.',
    },
    howItWorks: [
      {
        step: '01',
        title: 'Problem Mapping & Encoding',
        detail: 'Classical variables or molecular Hamiltonians are encoded into qubit states via amplitude or angle encoding.',
      },
      {
        step: '02',
        title: 'Parameterized Quantum Circuit',
        detail: 'Entangling gates and tunable rotations transform the quantum state inside a high-dimensional Hilbert space.',
      },
      {
        step: '03',
        title: 'Measurement & Syndrome Decoding',
        detail: 'Projective measurements collapse states into bitstrings while error-correction decoders flag physical faults.',
      },
      {
        step: '04',
        title: 'Classical Optimization Loop',
        detail: 'A classical CPU/GPU updates circuit angles or control pulses based on expectation values.',
      },
    ],
    keyConcepts: [
      { term: 'Superposition & Entanglement', definition: 'Quantum phenomena allowing correlated multi-qubit probability amplitudes.' },
      { term: 'Quantum Error Correction', definition: 'Encoding logical qubits across many physical qubits to detect and fix noise.' },
      { term: 'Variational Circuits (VQE/QAOA)', definition: 'Hybrid quantum-classical loops suited for near-term noisy quantum processors.' },
      { term: 'Data-Loading Bottleneck', definition: 'The challenge of efficiently encoding massive classical datasets into quantum states.' },
    ],
    applications: [
      'AI-powered quantum error decoding for surface-code processors',
      'Quantum chemistry simulation for battery catalysts and material science',
      'Combinatorial optimization research in scheduling and routing',
      'Post-quantum cryptography migration and verification',
    ],
    advantages: [
      'Naturally represents quantum-mechanical systems intractable for classical simulation',
      'AI accelerates hardware calibration and suppresses physical error rates',
      'Active frontier for novel algorithmic primitives and optimization theory',
    ],
    limitations: [
      'Current hardware remains noisy with limited fault-tolerant logical qubits',
      'Broad practical quantum speedup over classical AI has not yet been demonstrated',
      'Loading large real-world datasets into qubits can negate theoretical speedups',
    ],
    industryUseCases: [
      { industry: 'Materials Science', useCase: 'Simulating molecular ground states for nitrogen fixation and semiconductors.' },
      { industry: 'Quantum Hardware', useCase: 'Neural decoders reducing logical error rates on superconducting chips.' },
      { industry: 'Cybersecurity', useCase: 'Evaluating resilience against future quantum factoring algorithms.' },
    ],
    relatedIds: ['neural-networks', 'agi-research', 'world-models'],
    resources: [
      { title: 'AlphaQubit: Learning High-Accuracy Error Decoding for Quantum Processors', source: 'Nature / Google DeepMind (2024)', url: 'https://deepmind.google/discover/blog/alphaqubit-tackles-one-of-quantum-computings-biggest-challenges/', type: 'Paper' },
      { title: 'IBM Quantum Learning', source: 'IBM Quantum', url: 'https://learning.quantum.ibm.com/', type: 'Course' },
    ],
    planet: {
      orbitRadius: 29,
      orbitSpeed: 0.042,
      orbitInclination: 0.18,
      initialAngle: 2.95,
      size: 1.32,
      color: '#c084fc',
      secondaryColor: '#00f0ff',
      emissive: '#9333ea',
      hasRing: true,
      ringColor: '#a855f7',
      surfaceStyle: 'quantum',
      rotationSpeed: 0.45,
    },
  },
  {
    id: 'agi-research',
    slug: 'agi-research',
    name: 'AGI Research',
    shortName: 'AGI Research',
    tagline: 'Investigating broad reasoning, continual learning, alignment, and safety at human-level generality.',
    category: 'Compute & Frontier',
    maturity: 'Exploratory',
    accentColor: '#e2f1ff',
    summary:
      'Artificial General Intelligence (AGI) research investigates how to build systems capable of learning and reasoning reliably across virtually any cognitive task—paired tightly with alignment, interpretability, and rigorous evaluation.',
    explanations: {
      beginner:
        'Today’s AI tools are great at specific tasks like translating or coding, but still make silly mistakes outside what they practiced. AGI research explores whether software could eventually learn new skills as flexibly as a person—and how to keep such systems safe and helpful.',
      intermediate:
        'Key research pillars include test-time compute scaling, abstract reasoning benchmarks (like ARC-AGI), mechanistic interpretability, scalable oversight, and robust out-of-distribution generalization.',
      advanced:
        'AGI remains an open scientific problem with no consensus definition or confirmed timeline. Core technical gaps include sample-efficient continual learning, causal world modeling, long-horizon credit assignment, verifiable alignment under distributional shift, and formal guarantees around deceptive or reward-hacking behavior.',
    },
    howItWorks: [
      {
        step: '01',
        title: 'Capability Hypothesis & Benchmarking',
        detail: 'Researchers design contamination-resistant evaluations (e.g., novel reasoning puzzles) to probe genuine generalization.',
      },
      {
        step: '02',
        title: 'Search & Test-Time Compute',
        detail: 'Inference-time verification, tree search, and deliberation let models invest more compute on harder problems.',
      },
      {
        step: '03',
        title: 'Interpretability & Safety Audits',
        detail: 'Sparse autoencoders, red-teaming, and adversarial evals examine internal representations and failure modes.',
      },
      {
        step: '04',
        title: 'Governance & Deployment Staged Gates',
        detail: 'Responsible scaling frameworks define capability thresholds and mitigation requirements before release.',
      },
    ],
    keyConcepts: [
      { term: 'Test-Time Compute', definition: 'Allocating additional reasoning steps at inference rather than only scaling pre-training.' },
      { term: 'Mechanistic Interpretability', definition: 'Reverse-engineering neural weights into understandable circuits and human concepts.' },
      { term: 'Scalable Oversight', definition: 'Methods allowing humans to accurately supervise systems that assist on complex tasks.' },
      { term: 'ARC-AGI Benchmark', definition: 'Fluid-intelligence puzzle benchmark measuring adaptation to novel visual-logic rules.' },
    ],
    applications: [
      'Advancing AI safety, red-teaming, and reliability science for today’s models',
      'Improving mathematical proof verification and automated scientific discovery',
      'Developing transparent interpretability tools for high-stakes sectors',
      'Shaping international evaluation standards and responsible scaling policies',
    ],
    advantages: [
      'Drives foundational progress in reasoning reliability and error checking',
      'Spurs deep collaboration across computer science, neuroscience, and ethics',
      'Strengthens safety engineering applicable to current narrow AI deployments',
    ],
    limitations: [
      'No universally accepted technical definition or arrival date exists',
      'Current architectures still struggle with continual learning and causal robustness',
      'Societal, economic, and alignment risks demand cautious empirical evaluation',
    ],
    industryUseCases: [
      { industry: 'AI Safety Institutes', useCase: 'Standardized dangerous-capability evaluations and pre-deployment audits.' },
      { industry: 'Formal Mathematics', useCase: 'Pairing language models with proof assistants like Lean to verify theorems.' },
      { industry: 'Policy & Governance', useCase: 'Designing compute accountability and incident-reporting frameworks.' },
    ],
    relatedIds: ['agentic-ai', 'world-models', 'neural-networks', 'quantum-ai'],
    resources: [
      { title: 'On the Measure of Intelligence (Chollet, 2019)', source: 'arXiv / François Chollet', url: 'https://arxiv.org/abs/1911.01547', type: 'Paper' },
      { title: 'Mapping the Mind of a Large Language Model', source: 'Anthropic Research (2024)', url: 'https://www.anthropic.com/research/mapping-mind-language-model', type: 'Paper' },
    ],
    planet: {
      orbitRadius: 32.8,
      orbitSpeed: 0.035,
      orbitInclination: -0.11,
      initialAngle: 5.7,
      size: 1.7,
      color: '#e2f1ff',
      secondaryColor: '#38bdf8',
      emissive: '#94a3b8',
      hasRing: true,
      ringColor: '#e2f1ff',
      moons: 3,
      surfaceStyle: 'crystalline',
      rotationSpeed: 0.16,
    },
  },
  {
    id: 'spatial-computing',
    slug: 'spatial-computing',
    name: 'Spatial Computing',
    shortName: 'Spatial',
    tagline: 'Blending real-world 3D geometry, digital twins, and AI-guided mixed-reality interaction.',
    category: 'Interaction & Spatial',
    maturity: 'Rapidly Maturing',
    accentColor: '#2dd4bf',
    summary:
      'Spatial Computing fuses 3D reconstruction, real-time tracking, gaze/gesture input, and generative 3D assets so computing moves seamlessly beyond flat rectangles into physical space.',
    explanations: {
      beginner:
        'Spatial Computing puts interactive digital objects directly into your real room through AR glasses, headsets, or 3D web screens—so you can walk around a virtual engine, prototype, or map like it is really sitting on your desk.',
      intermediate:
        'Core building blocks include SLAM tracking, depth meshes, hand/eye tracking, WebXR/OpenXR standards, and AI-driven scene reconstruction techniques like Neural Radiance Fields (NeRFs) and 3D Gaussian Splatting.',
      advanced:
        '3D Gaussian Splatting represents radiance fields as explicit anisotropic 3D Gaussians rasterized via differentiable tile-based alpha blending at >100 FPS. Combined with visual-inertial odometry and spatial scene graphs, AI agents can reason about affordances directly inside metric 3D environments.',
    },
    howItWorks: [
      {
        step: '01',
        title: 'Room Scanning & Depth Mesh',
        detail: 'Stereo cameras, LiDAR, or structured light reconstruct surfaces, occlusion planes, and room illumination.',
      },
      {
        step: '02',
        title: '3D Representation',
        detail: 'Environments are encoded as polygon meshes, point clouds, NeRFs, or 3D Gaussian Splats for fast rendering.',
      },
      {
        step: '03',
        title: 'Spatial Tracking & Input',
        detail: 'Visual-inertial odometry fuses IMU and camera motion while ML tracks hands, gaze, and voice.',
      },
      {
        step: '04',
        title: 'Contextual Rendering',
        detail: 'Digital layers are anchored persistently with physically consistent lighting and depth occlusion.',
      },
    ],
    keyConcepts: [
      { term: '3D Gaussian Splatting', definition: 'Fast, photorealistic 3D scene representation built from oriented translucent ellipsoids.' },
      { term: 'Digital Twin', definition: 'A live, synchronized 3D virtual replica of a physical facility, city, or machine.' },
      { term: '6DoF Tracking', definition: 'Measuring both position (X, Y, Z) and orientation (pitch, yaw, roll) in real time.' },
      { term: 'Occlusion', definition: 'Hiding virtual pixels behind closer physical objects so illusions feel grounded.' },
    ],
    applications: [
      'Architectural walkthroughs and urban planning digital twins',
      'Remote maintenance with anchored 3D repair annotations',
      'Medical anatomy visualization and surgical rehearsal',
      'Interactive 3D web museums, science education, and design reviews',
    ],
    advantages: [
      'Improves spatial comprehension of complex 3D systems and assemblies',
      'Enables hands-free contextual guidance during physical fieldwork',
      'Drastically speeds photorealistic scene capture via neural rendering',
    ],
    limitations: [
      'Wearable hardware comfort, battery life, and optical field-of-view trade-offs',
      'Motion sickness risk if frame rates drop or tracking latency spikes',
      'Large 3D assets require aggressive compression for mobile web delivery',
    ],
    industryUseCases: [
      { industry: 'AEC & Construction', useCase: 'Overlaying BIM schematics against live site builds to catch clashes early.' },
      { industry: 'Aerospace', useCase: 'Immersive cockpit ergonomics reviews and maintenance training simulations.' },
      { industry: 'Cultural Heritage', useCase: 'Preserving historical monuments as navigable Gaussian-splat archives.' },
    ],
    relatedIds: ['computer-vision', 'world-models', 'robotics-physical-ai', 'multimodal-ai'],
    resources: [
      { title: '3D Gaussian Splatting for Real-Time Radiance Field Rendering', source: 'arXiv / Kerbl et al. (2023)', url: 'https://arxiv.org/abs/2308.04079', type: 'Paper' },
      { title: 'WebXR Device API Documentation', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/API/WebXR_Device_API', type: 'Documentation' },
    ],
    planet: {
      orbitRadius: 17.2,
      orbitSpeed: 0.08,
      orbitInclination: 0.22,
      initialAngle: 0.75,
      size: 1.18,
      color: '#2dd4bf',
      secondaryColor: '#0284c7',
      emissive: '#0d9488',
      surfaceStyle: 'grid',
      rotationSpeed: 0.34,
    },
  },
  {
    id: 'world-models',
    slug: 'world-models',
    name: 'World Models',
    shortName: 'World Models',
    tagline: 'Internal physics-aware simulators allowing AI to predict, imagine, and plan actions.',
    category: 'Compute & Frontier',
    maturity: 'Active Research',
    accentColor: '#60a5fa',
    summary:
      'World models learn compact representations of how environments evolve over time—letting an AI agent anticipate the consequences of actions inside an internal simulation before acting in reality.',
    explanations: {
      beginner:
        'When you reach for a full glass of water, your brain already imagines what happens if you tilt it too fast. A world model gives AI that same kind of mental "imagination" so it can practice outcomes before moving.',
      intermediate:
        'Inspired by model-based reinforcement learning and JEPA (Joint Embedding Predictive Architectures), world models encode observations into latent states and learn transition dynamics p(s_{t+1} | s_t, a_t) to simulate future trajectories.',
      advanced:
        'Modern approaches split between pixel-space generative video simulators and abstract latent prediction (e.g., DreamerV3, V-JEPA, Genie). Planning in latent space avoids wasting capacity on unpredictable high-frequency textures while optimizing energy-based or value-guided rollouts.',
    },
    howItWorks: [
      {
        step: '01',
        title: 'Observation Encoding',
        detail: 'High-dimensional video frames or sensor streams compress into compact latent world-state vectors.',
      },
      {
        step: '02',
        title: 'Dynamics Prediction',
        detail: 'A transition model predicts future latent states conditioned on current state and candidate actions.',
      },
      {
        step: '03',
        title: 'Imagined Rollouts',
        detail: 'Multiple hypothetical futures are rolled out rapidly inside memory without risking real hardware.',
      },
      {
        step: '04',
        title: 'Action Selection & Correction',
        detail: 'The planner chooses the highest-value action sequence and recalibrates whenever real observations diverge.',
      },
    ],
    keyConcepts: [
      { term: 'Model-Based RL', definition: 'Learning a predictive environment model to plan policies with far fewer real-world trials.' },
      { term: 'JEPA Architecture', definition: 'Predicting abstract missing representations rather than every noisy pixel detail.' },
      { term: 'Counterfactual Rollout', definition: 'Simulating "what if I did action B instead of A?" inside a learned state space.' },
      { term: 'Physical Consistency', definition: 'Respecting object permanence, gravity, momentum, and occlusion over time.' },
    ],
    applications: [
      'Sample-efficient training environments for autonomous driving and robotics',
      'Interactive playable 3D simulations generated from images or prompts',
      'Complex planning in supply-chain and energy-grid control systems',
      'Benchmarking causal reasoning and intuitive physics in AI',
    ],
    advantages: [
      'Allows safe trial-and-error inside simulation before touching real hardware',
      'Dramatically improves data efficiency compared to pure model-free RL',
      'Enables long-horizon forecasting and counterfactual evaluation',
    ],
    limitations: [
      'Prediction errors compound over long imagined time horizons',
      'Current video-generation world models can still violate subtle physics',
      'Evaluating whether a model truly learns causal laws remains hard',
    ],
    industryUseCases: [
      { industry: 'Autonomous Vehicles', useCase: 'Generating rare edge-case traffic scenarios to stress-test planners.' },
      { industry: 'Robotics', useCase: 'Zero-shot mental rehearsal for tabletop object rearrangement.' },
      { industry: 'Interactive Simulation', useCase: 'Synthesizing controllable training worlds from real-world footage.' },
    ],
    relatedIds: ['robotics-physical-ai', 'spatial-computing', 'agi-research', 'computer-vision'],
    resources: [
      { title: 'World Models (Ha & Schmidhuber, 2018)', source: 'arXiv / Ha & Schmidhuber', url: 'https://arxiv.org/abs/1803.10122', type: 'Paper' },
      { title: 'Mastering Diverse Domains through World Models (DreamerV3)', source: 'arXiv / Hafner et al. (2023)', url: 'https://arxiv.org/abs/2301.04104', type: 'Paper' },
    ],
    planet: {
      orbitRadius: 27.2,
      orbitSpeed: 0.046,
      orbitInclination: -0.19,
      initialAngle: 3.9,
      size: 1.48,
      color: '#60a5fa',
      secondaryColor: '#0f172a',
      emissive: '#3b82f6',
      surfaceStyle: 'banded',
      rotationSpeed: 0.24,
    },
  },
  {
    id: 'bci',
    slug: 'brain-computer-interfaces',
    name: 'Brain-Computer Interfaces',
    shortName: 'BCIs',
    tagline: 'Decoding neural signals with machine learning to restore communication and mobility.',
    category: 'Interaction & Spatial',
    maturity: 'Active Research',
    accentColor: '#f472b6',
    summary:
      'Brain-Computer Interfaces translate electrical or metabolic brain activity into digital commands—combining biomedical sensors with real-time AI decoding to help patients communicate, type, and move prosthetics.',
    explanations: {
      beginner:
        'A Brain-Computer Interface listens gently to faint electrical rhythms produced when you think about moving a hand or speaking a word, and uses AI to turn those patterns into text on a screen or movement in a robotic arm.',
      intermediate:
        'Systems range from non-invasive EEG headsets (scalp electrodes) to invasive intracortical microelectrode arrays. Machine-learning decoders clean noise, extract spectral or spike features, and map neural trajectories to cursor control or speech phonemes.',
      advanced:
        'Speech BCIs employ recurrent neural networks and transformer language models to decode high-gamma ECoG or Utah-array multi-unit spike activity into phonemes in near real time. Key hurdles include non-stationary signal drift caused by gliosis/electrode micromotion, biocompatibility, and strict neural-data privacy.',
    },
    howItWorks: [
      {
        step: '01',
        title: 'Neural Signal Acquisition',
        detail: 'Non-invasive EEG/fNIRS or implanted microelectrodes capture microvolt neural oscillations or action potentials.',
      },
      {
        step: '02',
        title: 'Filtering & Artifact Removal',
        detail: 'Signal processing strips power-line interference, blinks, and muscle artifacts from raw channels.',
      },
      {
        step: '03',
        title: 'AI Decoding & Calibration',
        detail: 'Adaptive classifiers or sequence models translate neural features into intended cursor vectors or phonemes.',
      },
      {
        step: '04',
        title: 'Closed-Loop Feedback',
        detail: 'Visual, cursor, or sensory feedback lets users naturally refine mental commands over practice sessions.',
      },
    ],
    keyConcepts: [
      { term: 'EEG vs. Intracortical', definition: 'Scalp sensors offer safety and convenience; implants deliver far higher spatial resolution.' },
      { term: 'Neural Decoding', definition: 'Inferring motor intent, speech, or attention states from time-series brain recordings.' },
      { term: 'Signal Drift', definition: 'Gradual shifts in recorded neural patterns requiring continual decoder recalibration.' },
      { term: 'Neuroprivacy', definition: 'Ethical and cryptographic safeguards protecting intimate cognitive data.' },
    ],
    applications: [
      'Restoring text and synthesized speech for people with severe paralysis or ALS',
      'Thought-controlled cursors and robotic prosthetic limbs',
      'Closed-loop neurostimulation research for epilepsy and Parkinson’s disease',
      'Sleep-stage monitoring and cognitive neuroscience research',
    ],
    advantages: [
      'Restores vital communication independence for patients with locked-in conditions',
      'Opens direct, non-muscular pathways for assistive robotics',
      'Accelerates scientific understanding of human cortical representation',
    ],
    limitations: [
      'Invasive implants carry surgical risks and long-term tissue biocompatibility hurdles',
      'Non-invasive EEG has low bandwidth and high environmental noise',
      'Raises profound ethics, consent, and mental-privacy governance questions',
    ],
    industryUseCases: [
      { industry: 'Assistive Medicine', useCase: 'Clinical speech neuroprostheses achieving rapid conversational decoding.' },
      { industry: 'Rehabilitation', useCase: 'Paired BCI-exoskeleton therapy supporting post-stroke motor recovery.' },
      { industry: 'Neuroscience', useCase: 'Mapping sensorimotor cortex plasticity during long-term learning.' },
    ],
    relatedIds: ['neural-networks', 'robotics-physical-ai', 'spatial-computing', 'nlp'],
    resources: [
      { title: 'A High-Performance Neuroprosthesis for Speech Decoding (Willett et al., 2023)', source: 'Nature', url: 'https://www.nature.com/articles/s41586-023-06377-x', type: 'Paper' },
      { title: 'UNESCO Ethics of Neurotechnology', source: 'UNESCO', url: 'https://www.unesco.org/en/ethics-neurotech', type: 'Guide' },
    ],
    planet: {
      orbitRadius: 20.8,
      orbitSpeed: 0.066,
      orbitInclination: 0.25,
      initialAngle: 5.1,
      size: 1.08,
      color: '#f472b6',
      secondaryColor: '#6366f1',
      emissive: '#db2777',
      surfaceStyle: 'nebula',
      rotationSpeed: 0.39,
    },
  },
];

export const TECHNOLOGY_CATEGORIES = [
  'All',
  'Foundation & Reasoning',
  'Perception & Embodiment',
  'Interaction & Spatial',
  'Compute & Frontier',
] as const;

export function getTechnologyBySlug(slug: string): Technology | undefined {
  return TECHNOLOGIES.find((t) => t.slug === slug || t.id === slug);
}
