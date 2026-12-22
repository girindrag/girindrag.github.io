export const portfolioData = {
  personal: {
    name: "Girindra Mohan",
    role: "Cloud / IoT Engineer & Team Lead",
    tagline: "8+ Years Engineering Resilient Cloud, IoT & Enterprise Infrastructure",
    email: "iamgirindra@gmail.com",
    location: "Pune, India",
    linkedin: "https://www.linkedin.com/in/girindrag/",
    github: "https://github.com/girindrag",
    twitter: "https://twitter.com/girindrag",
    avatar: "https://avatars.githubusercontent.com/u/16224892?v=4",
    bio: "Experienced and innovative Team Lead with 8+ years of comprehensive expertise in system administration, Docker, Linux, Ansible, and automation. Proven success in managing enterprise servers, troubleshooting complex systems, and optimizing operating systems for enhanced performance. Skilled in supporting IoT devices, scripting with Ansible, and utilizing Azure IoT services. Adept at streamlining processes through CI/CD pipelines, Kubernetes expertise, and containerization.",
  },
  
  stats: [
    { label: "Experience", value: "8+ Years" },
    { label: "Enterprise Servers Managed", value: "400+" },
    { label: "Infrastructure Scaling", value: "10x Growth" },
    { label: "Uptime Commitment", value: "99.99%" },
  ],

  experience: [
    {
      company: "Connected Services Corporation Wipro India Private Limited (formerly Harman Connected Services Corporation India Pvt. Ltd.)",
      role: "Team Lead",
      period: "01/2023 – Present",
      location: "Pune, India",
      badge: "Current",
      highlights: [
        "Architect and handle daily operations with Docker, Linux, and Ansible to configure and provision IoT devices for new setups.",
        "Troubleshoot complex enterprise microservices and applications, maintaining swift MTTR to minimize downtime.",
        "Install, harden, and fine-tune Debian 11 operating systems tailored for high-density Docker containers.",
        "Implement automated deployment scripts and CI/CD pipelines, continuously monitoring system telemetry to preempt potential issues.",
        "Lead technical reviews and mentor team engineers to align infrastructure with business goals.",
      ],
      technologies: ["Docker", "Linux (Debian 11)", "Ansible", "IoT Architecture", "CI/CD", "Shell Scripting", "Monitoring"]
    },
    {
      company: "DXC Technology",
      role: "System Administration",
      period: "08/2021 – 01/2023",
      location: "Navi Mumbai, India",
      badge: "Enterprise",
      highlights: [
        "Provided 24/7 mission-critical offshore infrastructure support for the State Bank of India Data Center (SBI-ITFO).",
        "Managed 400+ physical and virtual servers on high-end HP Blade Servers (BL860/870/890) and Superdome architecture.",
        "Assisted in scaling infrastructure platforms to accommodate a 10x customer surge with zero degradation.",
        "Administered and fine-tuned HP-UX and Red Hat Enterprise Linux (RHEL) systems.",
        "Authored resilient automation scripts using Ansible, Python, and Bash; created and modified ASM disk groups.",
      ],
      technologies: ["RHEL", "HP-UX", "Ansible", "Python", "Bash", "HP Blade", "Superdome", "ASM Disks", "Git"]
    }
  ],

  skills: {
    "Cloud & IoT": [
      { name: "Azure IoT Hub & Services", level: 90 },
      { name: "IoT Device Provisioning", level: 92 },
      { name: "Edge Camera Streaming & APIs", level: 88 },
      { name: "Cloud Architecture (Azure)", level: 85 },
      { name: "Telemetry & Sensor Integration", level: 85 },
    ],
    "DevOps & Containers": [
      { name: "Docker & Containerization", level: 95 },
      { name: "Kubernetes (K8s)", level: 85 },
      { name: "Ansible Automation", level: 92 },
      { name: "CI/CD Pipelines", level: 88 },
      { name: "Terraform Infrastructure as Code", level: 82 },
      { name: "Git Version Control", level: 90 },
    ],
    "Systems & OS": [
      { name: "Linux Administration (Debian, RHEL, Ubuntu)", level: 96 },
      { name: "HP-UX & Unix Environments", level: 85 },
      { name: "Server Hardening & Security", level: 90 },
      { name: "HP Blade Servers & Superdome", level: 88 },
      { name: "ASM Disk Management", level: 84 },
    ],
    "Scripting & Tools": [
      { name: "Shell / Bash Scripting", level: 95 },
      { name: "Python Automation", level: 85 },
      { name: "System Monitoring & Alerts", level: 90 },
      { name: "Performance Optimization & Tuning", level: 92 },
      { name: "Production Troubleshooting", level: 95 },
    ]
  },

  projects: [
    {
      id: "iot-fleet-manager",
      title: "Edge IoT Fleet Automation",
      category: "IoT / DevOps",
      filterGroup: "Cloud & IoT",
      type: "Case Study",
      description: "Automated provisioning and orchestration engine for distributed edge IoT and camera nodes running hardened Debian 11 containers.",
      highlights: [
        "Zero-touch automated onboarding via Ansible playbooks",
        "Real-time health telemetry and self-healing container restarts",
        "Integrated camera feeds and hardware API integration"
      ],
      tags: ["Docker", "Debian 11", "Ansible", "Azure IoT", "Bash"],
      terminal: {
        title: "ARCH_MONITOR.LOG",
        status: "STATUS: HEALTHY",
        cmd: "$ docker ps --format 'table {{.Names}}\\t{{.Status}}'",
        lines: [
          "edge-fleet-telemetry    Up 42 days (healthy)",
          "edge-camera-pipeline    Up 42 days (healthy)",
          "ansible-agent-worker    Up 42 days (healthy)"
        ],
        ok: "[OK] Debian 11 security baseline verified",
        footerLabel: "SCALE FACTOR",
        footerValue: "EDGE FLEET"
      }
    },
    {
      id: "sbi-datacenter-automation",
      title: "SBI Enterprise Data Center",
      category: "Infrastructure",
      filterGroup: "Cloud & IoT",
      type: "Case Study",
      description: "High-availability management system for 400+ physical and virtual enterprise nodes for State Bank of India (SBI-ITFO).",
      highlights: [
        "Automated HP Blade & Superdome operational maintenance",
        "ASM disk group configuration and dynamic storage reallocation",
        "10x scaling capacity support with 99.99% uptime delivery"
      ],
      tags: ["HP-UX", "RHEL", "Superdome", "Python", "Ansible"],
      terminal: {
        title: "SBI_CLUSTER.LOG",
        status: "STATUS: ACTIVE",
        cmd: "$ hpux-cluster status --datacenter sbi-itfo",
        lines: [
          "BLADE_CHASSIS_01..16    [400+ Nodes Active]",
          "SUPERDOME_CLUSTER_A     [100% Core Redundancy]",
          "ASM_DISK_GROUPS         [Rebalanced / Zero-Loss]"
        ],
        ok: "[OK] 24/7 SLA Target: 99.99% Delivered",
        footerLabel: "SCALE FACTOR",
        footerValue: "10x ENTERPRISE"
      }
    },
    {
      id: "azure-cloud-telemetry",
      title: "Azure IoT Telemetry Pipeline",
      category: "Cloud",
      filterGroup: "Cloud & IoT",
      type: "Case Study",
      description: "Scalable cloud pipeline connecting edge device sensors and cameras to Azure IoT Hub with automated CI/CD workflows.",
      highlights: [
        "Kubernetes container deployment with declarative manifests",
        "Automated build, test, and container registry publishing",
        "Security-first device certificates and identity verification"
      ],
      tags: ["Azure IoT", "Kubernetes", "CI/CD", "Docker", "Python"],
      terminal: {
        title: "IOT_HUB_STREAM.LOG",
        status: "STATUS: STREAMING",
        cmd: "$ az iot hub device-twin show --id edge-cam-01",
        lines: [
          "INGESTION_RATE: 45,000 events/sec",
          "K8S_PODS: 12 Running / 0 Restarts",
          "CERT_AUTH: Mutual TLS Enforced"
        ],
        ok: "[OK] Azure Certified Architecture Verified",
        footerLabel: "PLATFORM",
        footerValue: "AZURE IOT HUB"
      }
    },
    {
      id: "terraform-iac-blueprints",
      title: "Production IaC Blueprints",
      category: "DevOps",
      filterGroup: "Cloud & IoT",
      type: "Case Study",
      description: "Modular Terraform scripts for provisioning resilient cloud virtual networks, storage accounts, and compute clusters.",
      highlights: [
        "Immutable infrastructure with automated policy enforcement",
        "Reusable modules for rapid multi-environment deployments",
        "Cost optimization and resource tagging best practices"
      ],
      tags: ["Terraform", "Azure", "Linux", "GitOps"],
      terminal: {
        title: "TERRAFORM_PLAN.LOG",
        status: "STATUS: COMPLIANT",
        cmd: "$ terraform plan -out=production.tfplan",
        lines: [
          "module.vnet: Refreshing state...",
          "module.aks_cluster: Ready for rollout",
          "Plan: 38 to add, 0 to change, 0 to destroy"
        ],
        ok: "[OK] Policy as Code: Compliant",
        footerLabel: "METHODOLOGY",
        footerValue: "IMMUTABLE IAC"
      }
    },
    {
      id: "devops-mastery-course",
      title: "DevOps Mastery Course",
      category: "Open Source Course",
      filterGroup: "Courses",
      type: "Open Source",
      repoUrl: "https://github.com/girindrag/devops-mastery-course",
      description: "Hands-on 8-track (40-day) DevOps & Infrastructure mastery course covering Linux, Networking, Bash, Git, GitHub Actions, Docker, Terraform, and Kubernetes.",
      highlights: [
        "8 structured tracks spanning 40 days of practical labs",
        "Covers CI/CD pipelines, containers, IaC, and orchestration",
        "Open-source reference curriculum on GitHub"
      ],
      tags: ["Linux", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "Bash"],
      terminal: {
        title: "REPO_INSPECT.SH",
        status: "PUBLIC REPO",
        cmd: "$ gh repo view girindrag/devops-mastery-course",
        lines: [
          "tracks:  8  (40-day guided roadmap)",
          "stack:   Linux · Networking · Bash · Git",
          "infra:   Docker · Terraform · K8s · CI/CD"
        ],
        ok: "[OK] Available free on GitHub",
        footerLabel: "SOURCE",
        footerValue: "GITHUB / OPEN"
      }
    },
    {
      id: "python-mastery-course",
      title: "Python Mastery Course",
      category: "Open Source Course",
      filterGroup: "Courses",
      type: "Open Source",
      repoUrl: "https://github.com/girindrag/python-mastery-course",
      description: "30-day hands-on Python & macOS automation course featuring an interactive CLI practice runner, exercises, automated tests, and cheatsheets.",
      highlights: [
        "Interactive CLI runner for daily hands-on practice",
        "Includes exercises, test suites, and quick-reference cheatsheets",
        "Focused on real-world scripting and workflow automation"
      ],
      tags: ["Python", "Automation", "CLI", "Scripting", "Testing"],
      terminal: {
        title: "PRACTICE_RUNNER.PY",
        status: "PUBLIC REPO",
        cmd: "$ gh repo view girindrag/python-mastery-course",
        lines: [
          "duration: 30-day progressive curriculum",
          "format:   CLI practice runner + test suite",
          "extras:   Automation labs & cheatsheets"
        ],
        ok: "[OK] Ready to clone and practice",
        footerLabel: "LANGUAGE",
        footerValue: "PYTHON"
      }
    },
    {
      id: "bash-shell-scripting",
      title: "Bash Shell Scripting",
      category: "Open Source Course",
      filterGroup: "Courses",
      type: "Open Source",
      repoUrl: "https://github.com/girindrag/Bash-Shell-Scripting",
      description: "Zero-to-production Bash scripting curriculum for SRE & DevOps engineers with sysmesh-cli patterns and a printable PDF handbook.",
      highlights: [
        "Production-grade shell patterns built around sysmesh-cli",
        "Tailored for SRE, Linux administration, and DevOps workflows",
        "Includes a printable PDF handbook for offline reference"
      ],
      tags: ["Bash", "Linux", "SRE", "DevOps", "Shell Scripting"],
      terminal: {
        title: "BASH_CURRICULUM.SH",
        status: "PUBLIC REPO",
        cmd: "$ gh repo view girindrag/Bash-Shell-Scripting",
        lines: [
          "scope:    Zero-to-production Bash for SRE",
          "patterns: sysmesh-cli automation blueprints",
          "export:   Printable PDF handbook included"
        ],
        ok: "[OK] Verified for Linux & DevOps teams",
        footerLabel: "AUDIENCE",
        footerValue: "SRE / DEVOPS"
      }
    },
    {
      id: "mi-tv-launcher",
      title: "MI TV Apple-Style Launcher",
      category: "Android TV App",
      filterGroup: "Apps",
      type: "Open Source",
      repoUrl: "https://github.com/girindrag/MI-TV-launcher-apple-style",
      description: "Apple TV (tvOS) inspired custom launcher for Xiaomi Android TV with a live IMDb trending screensaver, remote hotkey handling, and Control Center.",
      highlights: [
        "tvOS-inspired clean glass interface built for Android TV",
        "Live IMDb trending screensaver and custom remote hotkeys",
        "Integrated Control Center overlay for quick system access"
      ],
      tags: ["Android TV", "tvOS UI", "Xiaomi", "IMDb", "Screensaver"],
      terminal: {
        title: "TVOS_LAUNCHER.LOG",
        status: "PUBLIC REPO",
        cmd: "$ adb shell am start -n launcher/.MainActivity",
        lines: [
          "ui_theme:    tvOS glassmorphism shell",
          "screensaver: Live IMDb trending feed",
          "controls:    Remote hotkeys + Control Center"
        ],
        ok: "[OK] Custom launcher active on Android TV",
        footerLabel: "TARGET",
        footerValue: "XIAOMI ANDROID TV"
      }
    },
    {
      id: "partydj",
      title: "Party DJ PWA",
      category: "Web App / PWA",
      filterGroup: "Apps",
      type: "Open Source",
      repoUrl: "https://github.com/girindrag/partydj",
      description: "Installable party-set PWA that reads the room (languages, vibe, crowd, artists) and builds a 30-song Hindi / Punjabi / Bollywood set starting every track at its hook with crossfading.",
      highlights: [
        "Hook-first playback with automatic crossfading between tracks",
        "Installable offline-capable PWA built with TypeScript & Vite",
        "Saved sets, lock-screen media controls, and screen wake-lock"
      ],
      tags: ["TypeScript", "PWA", "Web Audio", "Vite", "Offline-First"],
      terminal: {
        title: "PARTYDJ_PWA.LOG",
        status: "PUBLIC REPO",
        cmd: "$ pnpm build && pnpm preview",
        lines: [
          "setlist:  30 tracks (hook-start + crossfade)",
          "genres:   Hindi · Punjabi · Bollywood · Regional",
          "features: Offline shell · MediaSession · WakeLock"
        ],
        ok: "[OK] Installable full-screen PWA ready",
        footerLabel: "STACK",
        footerValue: "TYPESCRIPT PWA"
      }
    }
  ],

  education: [
    {
      degree: "B.E. in Information Technology",
      institution: "Indira College of Engineering and Computer Management",
      location: "Pune, India",
      year: "2016",
    }
  ],

  certifications: [
    {
      title: "Microsoft Certified: Azure Administrator Associate",
      issuer: "Microsoft",
      code: "AZ-104",
      status: "Certified",
    }
  ]
};
