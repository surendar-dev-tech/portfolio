import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface ProjectShowcase {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  category: 'all' | 'fullstack' | 'microservices' | 'enterprise';
  categoryLabel: string;
  role: string;
  architecture: string;
  image?: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  repoUrl?: string;
  liveUrl?: string;
  endpoints: { method: string; path: string; desc: string; sampleResponse?: string }[];
  challenges: string;
  archDetails: { layer: string; detail: string }[];
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './projects.html',
  styleUrls: ['./projects.css'],
})
export class Projects {
  selectedCategory: string = 'all';
  searchQuery: string = '';
  activeLightboxImg: string | null = null;
  activeProjectModal: ProjectShowcase | null = null;

  // Active tab per project: 'overview' | 'architecture' | 'endpoints'
  projectTabs: { [id: string]: 'overview' | 'architecture' | 'endpoints' } = {};
  copiedCurlMap: { [endpointKey: string]: boolean } = {};

  projects: ProjectShowcase[] = [
    {
      id: 'joboptima',
      num: '01',
      title: 'JobOptima',
      subtitle: 'Smart Job Search & Career Recruitment Platform',
      category: 'fullstack',
      categoryLabel: 'Full-Stack',
      role: 'Full-Stack Software Engineer',
      architecture: 'Angular 20 Standalone + Spring Boot 3 + MariaDB',
      image: 'joboptima.jpg',
      liveUrl: 'https://joboptima.com/#/',
      summary: 'Enterprise job recruitment platform connecting job seekers with leading companies across 5 Lakh+ active job opportunities, featuring role-based candidate & employer portals.',
      highlights: [
        'Spring Security 6 with stateless JWT authentication and role-based access control (RBAC)',
        'Sub-100ms talent matching queries powered by composite indexed MariaDB schemas',
        'Streamlined candidate application workflows with multi-category job exploration'
      ],
      techStack: ['Angular 20', 'Spring Boot 3', 'Spring Security', 'MariaDB', 'JWT', 'REST APIs'],
      endpoints: [
        {
          method: 'POST',
          path: '/api/v1/auth/login',
          desc: 'Authenticates candidates and employers; issues stateless Bearer JWT',
          sampleResponse: '{\n  "token": "eyJhbGciOiJIUzI1NiIsInR5...",\n  "role": "ROLE_CANDIDATE",\n  "expiresIn": 86400\n}'
        },
        {
          method: 'GET',
          path: '/api/v1/jobs/search',
          desc: 'Filtered query matching titles and skills across 5 Lakh+ job postings',
          sampleResponse: '{\n  "totalElements": 524000,\n  "page": 0,\n  "jobs": [\n    { "title": "Java Full Stack Developer", "location": "Coimbatore / Remote", "type": "Full Time" }\n  ]\n}'
        },
        {
          method: 'POST',
          path: '/api/v1/applications/apply',
          desc: 'Multi-part candidate resume submission with file format validation',
          sampleResponse: '{\n  "applicationId": "APP-2025-09",\n  "status": "APPLIED"\n}'
        }
      ],
      challenges: 'Designed fine-grained Spring Security MethodSecurity (@PreAuthorize) so employers only access candidate data submitted to their specific job requisitions.',
      archDetails: [
        { layer: 'Frontend Tier', detail: 'Angular 20 Standalone Components with RxJS Reactive Forms & JWT Interceptor' },
        { layer: 'Security Filter', detail: 'OncePerRequestFilter validating Bearer tokens against Redis/Memory blacklist' },
        { layer: 'Data Tier', detail: 'MariaDB 11.2 with B-Tree composite indexes on (category_id, experience_years)' }
      ]
    },
    {
      id: 'obn',
      num: '02',
      title: 'OBN Creative Platform',
      subtitle: 'Branding, Digital Experiences & Enterprise Technology',
      category: 'fullstack',
      categoryLabel: 'Full-Stack & Cloud',
      role: 'Lead Full-Stack Software Engineer',
      architecture: 'React 19 + Tailwind CSS v4 + TypeScript + Hostinger PHP Mailer API',
      image: 'obn-creative.jpg',
      liveUrl: 'https://obn.org.in/',
      summary: 'Corporate digital agency platform presenting 3 core divisions (Branding, Technology, Studio). Features interactive service selectors, dynamic consultation & live demo request modals, real-time background PHP mailer integration, and seamless SPA routing.',
      highlights: [
        'Built with React 19, Vite 6, and Tailwind CSS v4 using high-contrast design tokens',
        'Native background PHP Mailer API (/api/contact.php) with instant email dispatch to info@obn.org.in',
        'Apache .htaccess SPA rewrite rules eliminating 404 refresh errors and optimizing browser caching'
      ],
      techStack: ['React 19', 'Tailwind CSS v4', 'TypeScript', 'Vite 6', 'Motion (Framer)', 'PHP Mailer', 'Hostinger'],
      endpoints: [
        {
          method: 'POST',
          path: '/api/contact.php',
          desc: 'Dispatches consultation, quote, and live demo requests directly via server mail',
          sampleResponse: '{\n  "success": true,\n  "message": "Consultation request sent successfully to info@obn.org.in."\n}'
        },
        {
          method: 'GET',
          path: '/sitemap.xml',
          desc: 'Automated SEO crawler index mapping all corporate divisions, services, and products',
          sampleResponse: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">...'
        }
      ],
      challenges: 'Resolved single-page application refresh 404 routing on Apache/LiteSpeed web servers via custom mod_rewrite rules, alongside WCAG AAA color contrast compliance.',
      archDetails: [
        { layer: 'Frontend Tier', detail: 'React 19 Single Page Application with Framer Motion, glassmorphism, and responsive orbit animations' },
        { layer: 'API & Mailer', detail: 'Lightweight PHP REST endpoint handling JSON payloads with server-side validation and MIME formatting' },
        { layer: 'Production Hosting', detail: 'Hostinger Cloud with Apache mod_rewrite for SPA deep links and mod_expires static caching' }
      ]
    },
    {
      id: 'unitedcloths',
      num: '03',
      title: 'UnitedCloths',
      subtitle: 'Custom Corporate Apparel & Bulk Clothing Manufacturer',
      category: 'microservices',
      categoryLabel: 'Microservices & VPS',
      role: 'Full-Stack Software Engineer & DevOps',
      architecture: 'Angular Standalone + Spring Boot Microservices + Linux VPS',
      image: 'unitedcloths.jpg',
      liveUrl: 'https://unitedcloths.com/',
      summary: 'High-volume custom clothing and corporate apparel manufacturing portal engineered for Indian and international enterprises. Features custom quote calculators, bulk order pipelines, pantone shade matching, and in-house manufacturing status tracking.',
      highlights: [
        'Automated B2B bulk quotation engine for custom corporate t-shirts, polos & uniforms',
        'Containerized microservices architecture handling inquiries, artwork, and tracking',
        'High-availability Linux VPS deployment with Nginx reverse proxy and Let\'s Encrypt SSL'
      ],
      techStack: ['Angular', 'Spring Boot 3', 'Microservices', 'Linux VPS', 'Docker', 'Nginx', 'MariaDB'],
      endpoints: [
        {
          method: 'POST',
          path: '/api/v1/quotes/custom-inquiry',
          desc: 'Processes custom garment requirements, fabric GSM, and quantity tiers',
          sampleResponse: '{\n  "inquiryId": "UC-2025-881",\n  "company": "Enterprise Tech",\n  "fabric": "Bio-Washed Cotton",\n  "status": "PROCESSING"\n}'
        },
        {
          method: 'GET',
          path: '/api/v1/products/fabric-catalog',
          desc: 'Lists corporate apparel catalog: Polos, Round Necks, Uniforms, and Pantone Shades',
          sampleResponse: '{\n  "categories": ["Polo T-Shirts", "Corporate Uniforms"],\n  "activeClients": "1000+"\n}'
        }
      ],
      challenges: 'Designed resilient high-availability microservices architecture with automated cron backups and SSL reverse proxy to handle high-traffic bulk corporate campaign inquiries.',
      archDetails: [
        { layer: 'Frontend Tier', detail: 'Angular Standalone SPA with interactive quote builder and responsive corporate showcase' },
        { layer: 'Microservices', detail: 'Spring Boot REST microservices handling catalog, inquiries, and CRM lead integration' },
        { layer: 'Infrastructure', detail: 'Ubuntu Linux VPS with Dockerized containers, Nginx reverse proxy, and Let\'s Encrypt SSL' }
      ]
    },
    {
      id: 'urbanbloom',
      num: '04',
      title: 'Urbanbloom',
      subtitle: 'Premium Custom Merchandise & Branded Apparel',
      category: 'fullstack',
      categoryLabel: 'Full-Stack',
      role: 'Full-Stack Architect',
      architecture: 'Angular SPA + Spring Boot REST APIs',
      image: 'urbanbloom.jpg',
      liveUrl: 'https://urban.obn.org.in/',
      summary: 'Custom corporate merchandise and apparel manufacturing platform enabling businesses to design, quote, and order custom polos, t-shirts, and team wear with fast pan-India delivery.',
      highlights: [
        'Interactive online apparel designer and logo placement preview',
        'Dynamic wholesale tier pricing with low MOQ starting at only 5 pcs',
        'Real-time order shipment tracking and digital quote generation'
      ],
      techStack: ['Angular', 'Spring Boot', 'SCSS Tokens', 'Custom Merchandise', 'REST APIs'],
      endpoints: [
        {
          method: 'POST',
          path: '/api/v1/apparel/quote',
          desc: 'Calculates dynamic bulk pricing based on fabric GSM, print type, and quantity',
          sampleResponse: '{\n  "product": "Corporate Polo",\n  "moq": 5,\n  "unitPrice": 420.00,\n  "delivery": "Pan India"\n}'
        },
        {
          method: 'GET',
          path: '/api/v1/shipments/track',
          desc: 'Provides real-time dispatch and logistics status for apparel orders',
          sampleResponse: '{\n  "status": "DISPATCHED",\n  "eta": "3 Business Days"\n}'
        }
      ],
      challenges: 'Created an intuitive custom apparel ordering flow and real-time wholesale pricing matrix optimized for seamless mobile and desktop conversion.',
      archDetails: [
        { layer: 'UI Architecture', detail: 'Angular Standalone structure with responsive product showcase and custom design controls' },
        { layer: 'Pricing Engine', detail: 'Dynamic volume discount matrix calculation with instant quote generation' },
        { layer: 'Backend Service', detail: 'Spring Boot REST APIs managing catalog taxonomies, quotes, and order workflows' }
      ]
    },
    {
      id: 'myshop',
      num: '05',
      title: 'MyShop POS',
      subtitle: 'Retail Store Management & Point-of-Sale System',
      category: 'fullstack',
      categoryLabel: 'Full-Stack',
      role: 'Full-Stack Software Engineer',
      architecture: 'Angular Standalone + Spring Boot REST APIs',
      image: 'myshop-pos.jpg',
      liveUrl: 'https://invenza-app.netlify.app/home',
      summary: 'All-in-one store management and POS platform designed for modern retailers. Features fast barcode billing, offline transaction capability, thermal printer receipts, and real-time inventory analytics.',
      highlights: [
        'High-speed POS checkout terminal with offline transaction mode',
        'Thermal receipt printer integration and instant SKU barcode lookup',
        'Complete retail inventory tracking, customer credits, and sales analytics'
      ],
      techStack: ['Angular', 'Spring Boot', 'REST APIs', 'Thermal Printer Ready', 'Offline-First'],
      endpoints: [
        {
          method: 'POST',
          path: '/api/v1/pos/billing/generate',
          desc: 'Generates retail invoice and updates stock levels in real time',
          sampleResponse: '{\n  "billNo": "BILL-042",\n  "total": 1095.00,\n  "mode": "CASH",\n  "status": "PAID"\n}'
        },
        {
          method: 'GET',
          path: '/api/v1/pos/inventory/stock',
          desc: 'Fetches real-time retail SKU catalog and low stock alerts',
          sampleResponse: '{\n  "totalSKUs": 1420,\n  "lowStockAlerts": 3\n}'
        }
      ],
      challenges: 'Engineered sub-second cashier billing workflows with offline local caching to ensure zero store downtime during internet disconnects.',
      archDetails: [
        { layer: 'Frontend POS', detail: 'Angular responsive terminal with fast keyboard shortcuts and ESC/POS thermal printing' },
        { layer: 'Offline Sync', detail: 'Local caching of bills with background synchronization to server upon reconnect' },
        { layer: 'Backend Service', detail: 'Spring Boot REST microservices handling inventory and payment ledgering' }
      ]
    },
    {
      id: 'mysaleza',
      num: '06',
      title: 'Enterprise CRM Platform (MySaleza)',
      subtitle: 'Sales Order Automation & Dynamic Payment Links',
      category: 'enterprise',
      categoryLabel: 'Enterprise CRM',
      role: 'Backend & Database Architect',
      architecture: 'Spring Boot Microservices + RabbitMQ + MariaDB',
      image: 'mysaleza.png',
      summary: 'B2B sales management portal automating quotation pipelines, GST-compliant invoicing, dynamic payment links, and webhook revenue reconciliation.',
      highlights: [
        'Automated payment link generation and signature verification',
        'Decoupled microservices communicating asynchronously via RabbitMQ',
        'Optimized JPA/Hibernate queries reducing database latency by 45%'
      ],
      techStack: ['Spring Boot', 'Microservices', 'RabbitMQ', 'MariaDB', 'Payment Webhooks', 'JPA/Hibernate'],
      endpoints: [
        {
          method: 'POST',
          path: '/api/v1/invoices/payment-link',
          desc: 'Dispatches dynamic payment links with HMAC-SHA256 signature tokens',
          sampleResponse: '{\n  "invoiceNumber": "INV-2025-441",\n  "paymentUrl": "https://pay.gateway.com/p/89x2",\n  "amountDue": 145000.00\n}'
        },
        {
          method: 'POST',
          path: '/api/v1/payments/webhook',
          desc: 'Reconciles payment gateway callbacks with idempotent signature verification',
          sampleResponse: '{\n  "status": "RECONCILED",\n  "credited": true,\n  "ledgerRef": "LDG-8821"\n}'
        },
        {
          method: 'GET',
          path: '/api/v1/leads/pipeline-velocity',
          desc: 'Aggregated conversion rates and sales rep commission velocity metrics',
          sampleResponse: '{\n  "totalActiveDeals": 142,\n  "weightedPipelineValue": "₹42,80,000"\n}'
        }
      ],
      challenges: 'Handled high-volume concurrent invoice generation using optimistic locking (@Version) and idempotent webhook reconciliation to eliminate double-crediting.',
      archDetails: [
        { layer: 'Messaging Bus', detail: 'RabbitMQ exchange routing order.placed events to automated PDF invoice generator' },
        { layer: 'Concurrency', detail: 'JPA @Version optimistic locking preventing conflicting invoice status mutations' },
        { layer: 'Database Tuning', detail: 'HikariCP connection pool tuned to max 25 connections for sub-12ms queries' }
      ]
    },
    {
      id: 'job-transition',
      num: '07',
      title: 'Job Transition Assistant',
      subtitle: 'Career Guidance & Skill-Gap Analysis Platform',
      category: 'fullstack',
      categoryLabel: 'Full-Stack',
      role: 'Full-Stack Software Engineer',
      architecture: 'Angular + Spring Boot + AI Integration',
      image: 'Job Transition Assistant.png',
      summary: 'Career pivot and advisory platform empowering professionals with automated skill-gap analysis, target career roadmap matching, and resume keyword alignment.',
      highlights: [
        'Skill-gap analysis engine mapping competencies to target industry roles',
        'Automated resume optimization and industry keyword matching algorithms',
        'Interactive transition milestones tracker with personalized learning roadmaps'
      ],
      techStack: ['Angular', 'Spring Boot', 'REST APIs', 'MariaDB', 'RxJS'],
      endpoints: [
        {
          method: 'POST',
          path: '/api/v1/transition/analyze-gap',
          desc: 'Evaluates candidate skills against target career role benchmarks',
          sampleResponse: '{\n  "targetRole": "Cloud Architect",\n  "matchScore": "82%",\n  "recommendedSkills": ["Terraform", "AWS EKS"]\n}'
        },
        {
          method: 'POST',
          path: '/api/v1/resume/optimize',
          desc: 'Extracts resume text and generates keyword alignment recommendations',
          sampleResponse: '{\n  "optimizedScore": "94/100",\n  "suggestedKeywords": ["Microservices", "Event-Driven"]\n}'
        }
      ],
      challenges: 'Developed dynamic multi-criteria skill matching heuristics to calculate realistic career pivot feasibility scores in real time.',
      archDetails: [
        { layer: 'Frontend Tier', detail: 'Angular Reactive Forms with responsive milestone visualization and PDF report generation' },
        { layer: 'Analysis Engine', detail: 'Spring Boot domain service evaluating skill taxonomies with matrix scoring' },
        { layer: 'Storage', detail: 'MariaDB normalized tables storing career progression roadmaps and profile snapshots' }
      ]
    }
  ];

  getCategoryCount(category: string): number {
    if (category === 'all') return this.projects.length;
    return this.projects.filter(p => p.category === category).length;
  }

  get filteredProjects(): ProjectShowcase[] {
    return this.projects.filter(p => {
      const matchesCategory = this.selectedCategory === 'all' || p.category === this.selectedCategory;
      const q = this.searchQuery.toLowerCase().trim();
      if (!q) return matchesCategory;

      const matchesSearch = 
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.techStack.some(t => t.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }

  getProjectTab(id: string): 'overview' | 'architecture' | 'endpoints' {
    return this.projectTabs[id] || 'overview';
  }

  setProjectTab(id: string, tab: 'overview' | 'architecture' | 'endpoints') {
    this.projectTabs[id] = tab;
  }

  setCategory(cat: string) {
    this.selectedCategory = cat;
  }

  copyCurl(endpointKey: string, method: string, path: string) {
    const curlCmd = `curl -X ${method} https://api.surendar.dev${path} -H "Authorization: Bearer <TOKEN>"`;
    navigator.clipboard.writeText(curlCmd).then(() => {
      this.copiedCurlMap[endpointKey] = true;
      setTimeout(() => {
        this.copiedCurlMap[endpointKey] = false;
      }, 2000);
    });
  }

  openLightbox(event: Event, img: string) {
    event.stopPropagation();
    this.activeLightboxImg = img;
    document.body.style.overflow = 'hidden';
  }

  closeLightbox() {
    this.activeLightboxImg = null;
    if (!this.activeProjectModal) {
      document.body.style.overflow = 'auto';
    }
  }

  openSpecsModal(event: Event, proj: ProjectShowcase) {
    event.stopPropagation();
    this.activeProjectModal = proj;
    document.body.style.overflow = 'hidden';
  }

  closeSpecsModal() {
    this.activeProjectModal = null;
    document.body.style.overflow = 'auto';
  }
}
