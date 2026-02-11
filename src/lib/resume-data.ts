import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string): ImagePlaceholder => {
    const image = PlaceHolderImages.find(img => img.id === id);
    if (!image) {
        throw new Error(`Image with id ${id} not found.`);
    }
    return image;
};

export const resumeData = {
  profile: {
    name: "Praveen Kumar",
    title: "Cloud & DevOps Engineer",
    avatar: findImage('praveen-avatar'),
    summary: "Dynamic and results-oriented Cloud & DevOps Engineer with a proven track record of designing, implementing, and managing cloud infrastructure. Expertise in automating workflows, enhancing system reliability, and optimizing performance. Passionate about leveraging cutting-edge technologies to solve complex problems and drive business success.",
    location: "Bengaluru, India",
    email: "praveen.kumar@example.com",
    phone: "+91 98765 43210",
  },
  experience: [
    {
      company: "Tech Solutions Inc.",
      role: "Senior DevOps Engineer",
      period: "Jan 2021 - Present",
      description: "Led the cloud infrastructure team, managed CI/CD pipelines, and implemented containerization strategies using Docker and Kubernetes. Improved system uptime by 20% and reduced deployment time by 50%.",
    },
    {
      company: "Innovate Systems",
      role: "DevOps Engineer",
      period: "Jun 2018 - Dec 2020",
      description: "Automated infrastructure provisioning using Terraform and Ansible. Monitored system performance with Prometheus and Grafana, ensuring high availability and scalability of services.",
    },
    {
        company: "Data Weavers",
        role: "Junior System Administrator",
        period: "Jul 2016 - May 2018",
        description: "Managed and maintained on-premise servers and network infrastructure. Provided support for development teams and assisted in migrating services to AWS.",
    },
  ],
  projects: [
    {
      title: "Serverless CI/CD Pipeline",
      description: "Designed and implemented a fully serverless CI/CD pipeline on AWS using Lambda, CodePipeline, and CodeBuild.",
      contribution: "Reduced infrastructure costs by 40% and enabled developers to deploy code faster and more reliably.",
      technologies: ["AWS Lambda", "API Gateway", "CodePipeline", "IAM"],
      image: findImage('project-1'),
    },
    {
      title: "Kubernetes Cluster Automation",
      description: "Developed an automation framework to deploy and manage multi-cloud Kubernetes clusters.",
      contribution: "Simplified cluster management and ensured consistent configurations across different cloud providers (AWS, GCP).",
      technologies: ["Kubernetes", "Terraform", "Go", "Helm"],
      image: findImage('project-2'),
    },
    {
        title: "Real-time Log Analytics Platform",
        description: "Built a scalable log analytics platform using the ELK stack to process and visualize application logs in real-time.",
        contribution: "Improved troubleshooting capabilities and provided valuable insights into application performance and user behavior.",
        technologies: ["Elasticsearch", "Logstash", "Kibana", "Docker"],
        image: findImage('project-3'),
    },
  ],
  skills: {
    "Cloud Platforms": ["AWS", "Google Cloud Platform (GCP)", "Azure"],
    "Containerization": ["Docker", "Kubernetes", "Helm", "Istio"],
    "Infrastructure as Code": ["Terraform", "Ansible", "CloudFormation"],
    "CI/CD": ["Jenkins", "GitLab CI", "AWS CodePipeline", "ArgoCD"],
    "Programming": ["Python", "Go", "Bash Scripting"],
    "Monitoring": ["Prometheus", "Grafana", "ELK Stack", "Datadog"],
  },
  achievements: [
    {
      title: "AWS Certified DevOps Engineer - Professional",
      description: "Achieved professional-level certification, validating expertise in provisioning, operating, and managing distributed application systems on the AWS platform.",
    },
    {
      title: "Certified Kubernetes Administrator (CKA)",
      description: "Demonstrated proficiency in the hands-on administration of Kubernetes clusters.",
    },
    {
      title: "Tech Solutions 'Innovator of the Year' Award",
      description: "Recognized for outstanding contributions to infrastructure automation and a pivotal role in the successful migration to a microservices architecture.",
    },
  ],
};

export type ResumeData = typeof resumeData;
