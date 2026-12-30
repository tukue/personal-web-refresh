import React from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Github, ExternalLink, Lock, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

type Project = {
  title: string;
  description: string;
  details?: string[];
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  apkDownloadPath?: `/${string}.apk`;
  installHelpPath?: string;
  androidReleasesUrl?: string;
  featured?: boolean;
  private?: boolean;
};

const defaultProjects: Project[] = [
  {
    title: 'Tigrigna & Amharic Language Learning',
    description: 'An offline-first Android learning prototype for children to practice letters, numbers, and everyday words through audio, pictures, and interactive games.',
    details: [
      'Bilingual letter matching and letter-family practice with encouraging rewards',
      'Offline lessons and audio where available, without requiring an account',
      'Android 7.0 or newer · Preview 0.1.11 · 6.2 MB'
    ],
    tags: ['Independent Project', 'Android test app', 'TypeScript', 'Capacitor', 'GitHub Actions'],
    apkDownloadPath: '/downloads/Tigrigna-0.1.11-preview.apk',
    installHelpPath: '/download',
    androidReleasesUrl: 'https://github.com/tukue/personal-web-refresh/releases/tag/language-app-android-test',
    featured: true,
    private: true
  },
  {
    title: 'Real-Time Mobility — Stockholm Public Transport',
    description: 'A full-stack application connecting Stockholm\'s public transit data (SL Trafiklab APIs) to a responsive dashboard. Built with React + TypeScript on the frontend and Python FastAPI on the backend, containerized with Docker, and deployed via CI/CD.',
    tags: ['React', 'TypeScript', 'Vite', 'Python', 'FastAPI', 'httpx', 'Pydantic', 'slowapi', 'Supabase (PostgreSQL, optional)', 'Docker', 'GitHub Actions', 'Trivy', 'Render'],
    githubUrl: 'https://github.com/tukue/realtime-mobility',
    demoUrl: 'https://realtime-mobility-planer.onrender.com/',
    featured: true
  },
  {
    title: 'Platform Engineering DevSecOps Advisor',
    description: 'AI-assisted DevSecOps advisor that classifies platform-security findings and provides actionable remediation guidance for platform engineering and SRE teams.',
    details: [
      'Hybrid classification: rule-based detection plus multi-model zero-shot ensemble voting',
      'RAG pipeline with TF-IDF + keyword hybrid search, query expansion, and reranking over a security knowledge base',
      'Chain-of-thought reasoning, conversation memory, and full observability (structured logs, Prometheus metrics, health checks)',
      'Automated test suite with GitHub Actions CI/CD, deployed on Hugging Face Spaces'
    ],
    tags: ['Independent Project', 'DevSecOps', 'Agentic Workflow', 'RAG', 'Python', 'Gradio', 'Responsible AI', 'Hugging Face Spaces'],
    githubUrl: 'https://github.com/tukue/devsecops-platform-agent',
    demoUrl: 'https://huggingface.co/spaces/Tukue/platform-eng-agent-advisor',
    featured: true
  },
  {
    title: 'Customer Support AI Chatbot',
    description: 'E-commerce customer-support AI chatbot with guardrails, hybrid RAG retrieval over FAQ and product catalogs, and an optional generative fallback.',
    details: [
      'Hybrid architecture: deterministic intent routing first, DialoGPT generative fallback second',
      'Input/output guardrails for PII, profanity, prompt injection, and off-topic prompts — fail-closed by design',
      'TF-IDF + stemming retrieval over FAQ and product knowledge bases with zero external dependencies',
      'Env-driven configuration, Docker support, and GitHub Actions CI/CD with OIDC auto-deploy to Hugging Face Spaces'
    ],
    tags: ['Independent Project', 'Agentic Workflow', 'Prompt Injection Protection', 'Python', 'Responsible AI', 'RAG', 'Gradio', 'Hugging Face Spaces'],
    githubUrl: 'https://github.com/tukue/conversational-ai-chatbot',
    demoUrl: 'https://huggingface.co/spaces/Tukue/customer-support-ai',
    featured: true
  },
  {
    title: 'MetaFlow — Metabolic Health App',
    description: 'A metabolic health companion that turns daily habits into guided coaching, progress tracking, and personalized wellbeing guidance.',
    details: [
      'Personalized coaching, habit tracking, and daily guidance for metabolic wellbeing',
      'Type-safe frontend architected with Vite, React, and TypeScript',
      'Modern component-driven UI using shadcn/ui and Tailwind CSS',
      'CI/CD via GitHub Actions with preview and production deployments on Vercel',
      'Private repository — live demo available'
    ],
    tags: ['Independent Project', 'React', 'TypeScript', 'Vite', 'shadcn/ui', 'Tailwind CSS', 'DevOps', 'Vercel'],
    demoUrl: 'https://metabol-balance-app-pdur.vercel.app/',
    featured: true,
    private: true
  },
  {
    title: 'Book Recommender App for Avid Readers',
    description: 'An app that recommends self-improvement and growth books, with reading notes, curated cover art, and companion audiobooks.',
    details: [
      'Node.js and Express backend with Supabase (PostgreSQL) for books, notes, and users',
      'Personalized self-improvement and growth-book recommendations for avid readers',
      'Open Library API integration for book cover art',
      'Spotify integration to listen to companion audiobooks',
      'Jest + Supertest API tests, GitHub Actions CI/CD, deployed on Render',
      'Private repository — live demo available'
    ],
    tags: ['Independent Project', 'Node.js', 'Express', 'Supabase', 'React', 'Jest', 'GitHub Actions', 'Render'],
    demoUrl: 'https://book-notes-app-tfwv.onrender.com',
    featured: true,
    private: true
  },
  {
    title: 'FitShop — Multi-Tenant SaaS E-Commerce Platform',
    description: 'Multi-tenant SaaS e-commerce platform where fitness-equipment merchants spin up isolated storefronts in minutes — catalog, cart, Stripe checkout, and subscription billing.',
    details: [
      'Next.js App Router with React Server Components and server-side data fetching',
      'Neon serverless Postgres with row-level tenant isolation',
      'NextAuth v5 sessions carrying tenant ID for scoped, secure access',
      'Stripe Checkout and subscriptions with idempotent webhook handling',
      'Integration and end-to-end tests with Node test runner and Playwright, deployed on Vercel',
      'Private repository — live demo available'
    ],
    tags: ['Independent Project', 'Next.js', 'TypeScript', 'PostgreSQL', 'Stripe', 'NextAuth', 'Playwright', 'Vercel'],
    demoUrl: 'https://ecommerce-app-ecru-nine.vercel.app/',
    featured: true,
    private: true
  },
  {
    title: 'AWS FinOps Container Optimization for AI Workloads',
    description: 'Reference implementation of FinOps best practices for optimizing ECS/EKS-based AI workloads on AWS. Achieve cost optimization through spot instances, autoscaling, and intelligent resource management.',
    details: [
      'Spot instance strategies for AI training/inference',
      'Cost visibility and optimization'
    ],
    tags: ['AWS', 'FinOps', 'ECS', 'EKS', 'AI', 'Cost Optimization'],
    githubUrl: 'https://github.com/tukue/aws-finops-container-optimization',
    demoUrl: '#',
    featured: true
  },
  {
    title: 'MLOps CI/CD Pipeline',
    description: 'A complete MLOps pipeline demonstrating machine learning model training, deployment, and continuous integration/continuous deployment practices using FastAPI, scikit-learn, and automated workflows.',
    details: [
      'Machine learning model training with scikit-learn',
      'Model deployment with FastAPI',
      'CI/CD pipeline for automated workflows'
    ],
    tags: ['MLOps', 'CI/CD', 'FastAPI', 'scikit-learn', 'Docker'],
    githubUrl: 'https://github.com/tukue/mlops-model-ci-cd',
    demoUrl: '#',
    featured: true
  },
  {
    title: 'Cloud Infrastructure Automation',
    description: 'Developed infrastructure as code solutions using Terraform, implementing AWS services and Kubernetes orchestration with security best practices.',
    details: [],
    tags: ['Terraform', 'AWS', 'Kubernetes', 'Docker', 'Security'],
    githubUrl: 'https://github.com/tukue/simpleAppInfraCode',
    demoUrl: '#'
  },
  {
    title: 'Full-Stack React Application with AWS Amplify',
    description: 'A live full-stack web application built with React and AWS services, deployed through AWS Amplify with infrastructure defined as code.',
    details: [
      'Serverless backend with AWS Lambda functions and API Gateway',
      'Data persistence using DynamoDB with Amplify DataStore',
      'Authentication and authorization with Amazon Cognito',
      'AWS Amplify manages deployment and infrastructure as code'
    ],
    tags: ['React', 'AWS Amplify', 'Lambda', 'API Gateway', 'DynamoDB', 'Infrastructure as Code'],
    demoUrl: 'https://fullstackwebapp.d1sm4f16txh1pv.amplifyapp.com'
  },
  {
    title: 'DevOps Infrastructure Automation on AWS with Terraform, Ansible, and GitOps Tools',
    description: 'Designed and automated a complete DevOps infrastructure on AWS using Terraform, Terragrunt, Ansible, and ArgoCD. Ensured infrastructure compliance, scalability, and maintainability through Infrastructure as Code and security tooling.',
    details: [
      'Provisioned AWS infrastructure including VPC, EC2, S3, IAM, and Route 53 using Terraform and Terragrunt',
      'Automated Jenkins setup and software provisioning with Ansible playbooks',
      'Integrated Terrascan for static code analysis and compliance scanning of IaC',
      'Used ArgoCD for GitOps-style Kubernetes deployment configuration',
      'Managed remote state with S3 backend and DynamoDB locking for safe IaC workflows',
      'Enabled end-to-end CI/CD pipelines using Jenkins and GitHub integrations'
    ],
    tags: [
      'AWS', 'Terraform', 'Terragrunt', 'Ansible', 'Terrascan', 'ArgoCD', 'Jenkins',
      'CI/CD', 'Infrastructure as Code', 'DevOps', 'Automation', 'Scripting',
      'Infrastructure Management'
    ],
    githubUrl: 'https://github.com/tukue/terraform-jenkins-aws',
    demoUrl: '#'
  },
  {
    title: 'Azure DevOps Automation with Terraform, Terragrunt & ArgoCD',
    description: 'Automated the provisioning and configuration of Azure infrastructure using Terraform, Terragrunt, and shell scripting. Enhanced DevSecOps practices with Terrascan and streamlined deployment pipelines with ArgoCD for GitOps-driven workflows.',
    details: [
      'Provisioned scalable Azure infrastructure using Terraform and Terragrunt for modular, maintainable IaC',
      'Automated infrastructure configuration and software deployment via shell scripts',
      'Integrated Terrascan for continuous security and compliance scanning of infrastructure code',
      'Implemented GitOps deployment workflows using ArgoCD for Kubernetes resources',
      'Enabled DevOps tech enablement through pipeline automation and infrastructure standardization'
    ],
    tags: [
      'Azure', 'Terraform', 'Terragrunt', 'Shell Scripting', 'Terrascan',
      'ArgoCD', 'DevOps', 'DevSecOps', 'Infrastructure as Code', 'Automation'
    ],
    githubUrl: 'https://github.com/tukue/simpleAppProvisionAzure',
    demoUrl: '#'
  },
  {
    title: 'Three-Tier Azure Infrastructure with Bicep & PowerShell',
    description: 'Implemented a modular, secure three-tier architecture on Azure using Bicep templates and PowerShell scripts. The design includes network segmentation, private connectivity, and application monitoring, with a Terraform-like deployment workflow.',
    details: [
      'Designed modular Bicep templates for reusable and maintainable infrastructure code',
      'Automated deployment using PowerShell scripts following init, plan, and apply phases',
      'Implemented network segmentation for enhanced security and private connectivity',
      'Configured application monitoring and logging to ensure operational insights',
      'Adopted Infrastructure as Code best practices for Azure cloud environments'
    ],
    tags: [
      'Azure', 'Bicep', 'PowerShell', 'Infrastructure as Code', 'Network Segmentation',
      'Private Connectivity', 'Application Monitoring', 'DevOps', 'Automation'
    ],
    githubUrl: 'https://github.com/tukue/AzureInfrastuctureAsCode',
    demoUrl: '#'
  },
  {
    title: 'Implementing DevOps Monitoring Solution',
    description: 'Implemented comprehensive monitoring solutions using Grafana, Prometheus, and the ELK Stack for Kubernetes infrastructure visibility.',
    details: [],
    tags: ['Grafana', 'Prometheus', 'ELK Stack', 'Kubernetes'],
    githubUrl: 'https://github.com/tukue/simpleApplication',
    demoUrl: '#'
  },
  {
    title: 'Fullstack React AWS Amplify Application',
    description: 'Developed a modern fullstack web application using React and AWS cloud services through Amplify with secure authentication and real-time data.',
    details: [
      'Secure user authentication and authorization using Amazon Cognito',
      'Real-time data synchronization with GraphQL API and AppSync',
      'Serverless backend with DynamoDB for data persistence',
      'Responsive UI with AWS Amplify UI components',
      'Automated CI/CD pipeline for continuous deployment'
    ],
    tags: ['React', 'AWS Amplify', 'GraphQL', 'Cognito', 'DynamoDB', 'Fullstack Development', 'DevOps'],
    githubUrl: 'https://github.com/tukue/todo',
    demoUrl: '#'
  },
  {
    title: 'Node.js REST API with Express, Sequelize & PostgreSQL',
    description: 'Developed a robust RESTful API using Node.js, Express, Sequelize ORM, and PostgreSQL. Features include JWT-based user authentication, product and order management with full CRUD operations, and comprehensive Swagger API documentation.',
    details: [
      'Implemented secure user authentication using JSON Web Tokens (JWT)',
      'Designed and built CRUD endpoints for product and order management',
      'Used Sequelize ORM for efficient database modeling and queries',
      'Documented API endpoints and usage with Swagger for easy integration',
      'Structured code for scalability and maintainability following best practices'
    ],
    tags: [
      'Node.js', 'Express', 'Sequelize', 'PostgreSQL', 'JWT', 'REST API', 'Swagger', 'Backend'
    ],
    githubUrl: 'https://github.com/tukue/ecommerce-api',
    demoUrl: '#'
  },
  {
    title: 'Containerized Node.js Application on EKS',
    description: 'Developed and deployed a scalable Node.js application using containerization and infrastructure as code practices.',
    details: [
      'Containerized Node.js application with Docker multi-stage builds',
      'Infrastructure provisioning using Terraform',
      'Kubernetes deployments with replica sets for high availability',
      'CI/CD pipeline for automated builds and deployments'
    ],
    tags: ['Node.js', 'Docker', 'Amazon EKS', 'Terraform', 'AWS'],
    githubUrl: 'https://github.com/tukue/simpleAppInfraCode',
    demoUrl: '#'
  },
  {
    title: 'Python for Backend Development and Data Science',
    description: 'Developed multiple Python projects demonstrating proficiency in REST APIs, game development, test automation, and data analysis.',
    details: [
      'RESTful API Development with Flask framework and SQLAlchemy',
      'Automated test suites using pytest and Selenium',
      'Data processing pipelines using pandas and NumPy',
      'Data visualization using matplotlib and seaborn'
    ],
    tags: ['Python', 'Flask', 'pytest', 'pandas', 'NumPy', 'REST APIs'],
    githubUrl: 'https://github.com/tukue/simple_api',
    demoUrl: '#'
  },
  {
    title: 'Automated EKS Deployment for Spring Boot Microservices with Terraform & GitHub Actions',
    description: 'Provisioned infrastructure with Terraform and deployed a containerized application to AWS using a CI/CD pipeline with GitHub Actions.',
    details: [
      'Infrastructure provisioned on AWS using Terraform.',
      'CI/CD pipeline built with GitHub Actions for automated builds and testing.',
      'Deployment to Amazon EKS managed by the AWS CI/CD pipeline.',
      'Container images stored in Amazon ECR.',
      'Monitoring and logging implemented with AWS CloudWatch.'
    ],
    tags: ['Terraform', 'AWS', 'GitHub Actions', 'CI/CD', 'EKS', 'Docker', 'DevOps'],
    githubUrl: 'https://github.com/tukue/grocery-microservices',
    demoUrl: '#'
  },
  {
    title: 'Automated Infrastructure provisioning for scalable web app on GCP',
    description: 'Provisioned infrastructure on GCP with Terraform and automated deployments using a GitHub Actions CI/CD pipeline with IaC security scanning.',
    details: [
      'Infrastructure provisioned on GCP using Terraform',
      'CI/CD pipeline built with GitHub Actions for automated builds and testing',
      'Terraform security configuration scan using Terrascan'
    ],
    tags: ['Terraform', 'GCP', 'GitHub Actions', 'CI/CD', 'Security Scanning', 'DevOps'],
    githubUrl: 'https://github.com/tukue/terraform-automation',
    demoUrl: '#'
  },
  {
    title: 'AWS Event-Driven Application Development',
    description: 'Developed event-driven architecture using AWS services with focus on scalability, reliability and security best practices.',
    details: [
      'Implementing ECS restarting logic using Lambda function',
      'AWS Event bus for integrating communication between lambdas',
      'Step Functions for orchestrating complex workflows',
      'X-Ray for distributed tracing and debugging',
      'CloudFormation for infrastructure as code',
      'Security Hub for security findings and compliance'
    ],
    tags: ['AWS', 'CloudFormation', 'Lambda', 'Step Functions', 'X-Ray', 'Security Hub'],
    demoUrl: '#',
    featured: true
  },
  {
    title: 'ShopEase E-commerce Application',
    description: 'Modern, responsive e-commerce platform designed to provide a seamless shopping experience, built with React and TypeScript.',
    details: [
      'Built with React and TypeScript, with the backend integrated with Supabase',
      'CI/CD pipeline setup with GitHub Actions',
      'Dynamic product catalog, shopping cart functionality, and secure payment integration'
    ],
    tags: ['Fullstack Development', 'React', 'TypeScript', 'Supabase', 'DevOps'],
    demoUrl: '#',
    githubUrl: 'https://github.com/tukue/shopease-ecomerce',
    featured: true
  }
];

const Projects = ({ projects = defaultProjects }: { projects?: readonly Project[] }) => {
  return (
    <section id="projects" className="py-20">
      <h2 className="text-3xl font-bold text-center mb-12 tracking-tight sm:text-4xl">My Projects</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <Card key={project.title} role="article" aria-label={project.title} className="flex flex-col h-full border-2 border-transparent hover:border-primary/30 dark:hover:border-primary/20 transition-all duration-300 transform hover:-translate-y-1">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <CardTitle className="text-xl">
                  {project.title}
                </CardTitle>
                <div className="flex space-x-2">
                  {project.private ? (
                    <span
                      className="text-muted-foreground/50"
                      title="Private repository — code on request"
                      aria-label={`Private repository for ${project.title}`}
                    >
                      <Lock className="h-5 w-5" />
                    </span>
                  ) : project.githubUrl ? (
                    <a 
                      href={project.githubUrl}
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label={`GitHub repository for ${project.title}`}
                    >
                      <Github className="h-5 w-5" />
                    </a>
                  ) : (
                    <span className="text-muted-foreground/40 cursor-not-allowed">
                      <Github className="h-5 w-5" />
                    </span>
                  )}
                  {project.demoUrl && project.demoUrl !== '#' && (
                    <a 
                      href={project.demoUrl}
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="rounded-sm text-amber-300 hover:text-amber-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                      aria-label={`Live demo for ${project.title}`}
                    >
                      <ExternalLink className="h-5 w-5" />
                    </a>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow pb-6">
              <p className="text-muted-foreground mb-4">{project.description}</p>
              {project.details && project.details.length > 0 && (
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  {project.details.map((detail, index) => (
                    <li key={index}>{detail}</li>
                  ))}
                </ul>
              )}
            </CardContent>
            <CardFooter className="flex flex-col gap-4 pt-0">
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <Badge key={tag} variant="secondary" className="font-normal text-xs">{tag}</Badge>
                ))}
              </div>
              {project.demoUrl && project.demoUrl !== '#' && (
                <Button size="sm" className="w-full mt-2 bg-amber-300 text-slate-950 hover:bg-amber-200 focus-visible:ring-amber-300" asChild>
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                </Button>
              )}
              {(project.apkDownloadPath || project.androidReleasesUrl || project.installHelpPath) && (
                <div className="w-full text-center">
                  {project.apkDownloadPath && (
                    <Button className="w-full min-h-12 bg-amber-300 text-slate-950 hover:bg-amber-200 focus-visible:ring-amber-300" asChild>
                      <a href={project.apkDownloadPath} download={project.apkDownloadPath.split('/').pop()}>
                        <Download className="h-5 w-5 mr-2" aria-hidden="true" />
                        Download Android APK
                      </a>
                    </Button>
                  )}
                  <div className="flex flex-wrap justify-evenly text-sm underline underline-offset-4">
                    {project.installHelpPath && (
                      <a href={project.installHelpPath} className="p-3">Install help</a>
                    )}
                    {project.androidReleasesUrl && (
                      <a href={project.androidReleasesUrl} className="p-3" target="_blank" rel="noopener noreferrer"
                        aria-label={`View Android test release for ${project.title}`}>GitHub release</a>
                    )}
                  </div>
                </div>
              )}
              {project.githubUrl && !project.private && (
                <Button variant="outline" size="sm" className="w-full mt-2" asChild>
                  <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center justify-center gap-2"
                  >
                    <Github className="h-4 w-4" />
                    View Code
                  </a>
                </Button>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Projects;
