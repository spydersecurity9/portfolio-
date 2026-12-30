export type Project = { name: string; category: 'Tools' | 'Labs' | 'Forensics' | 'Development'; text: string; problem: string; tech: string[]; repo?: string }
export const links = { tryhackme: 'https://tryhackme.com/p/sandeshpantha', github: 'https://github.com/sandesh9978', linkedin: 'https://linkedin.com/in/sandesh-p-174834339', email: 'sandeshpantha178@gmail.com' }
// Add repo URLs once each repository is public.
export const projects: Project[] = [
  { name: 'ShieldNet Advanced Link Scanner', category: 'Tools', text: 'A Python link scanner with URL intelligence, threat feed lookups (Safe Browsing, VirusTotal, PhishTank, URLhaus), entropy, typosquatting and homograph checks, including Nepali brands such as eSewa and Khalti.', problem: 'Phishing and look-alike links.', tech: ['Python', 'FastAPI', 'Flask', 'SQLite'] },
  { name: 'Network Forensics CTF', category: 'Forensics', text: 'Recovered transferred files from a packet capture, repaired a corrupted pcapng with a Python script and decoded USB keyboard traffic.', problem: 'Rebuilding activity from captured traffic.', tech: ['Python', 'PCAP analysis', 'TLS'] },
  { name: 'Email Forensics CTF', category: 'Forensics', text: 'Recovered hidden data from an email file through layered decoding and image metadata.', problem: 'Tracing information hidden in email evidence.', tech: ['Base64', 'RC4', 'EXIF', 'OSINT'] },
  { name: 'GraphQL Security Scanner', category: 'Tools', text: 'A Python scanner for GraphQL APIs.', problem: 'Finding weaknesses in GraphQL endpoints.', tech: ['Python', 'GraphQL'] },
  { name: 'Malware Detection and Remediation', category: 'Tools', text: 'A heuristic detection and secure remediation tool.', problem: 'Spotting and handling suspicious files.', tech: ['Heuristics'] },
  { name: 'Password Strength Utility', category: 'Tools', text: 'A desktop tool that assesses password strength.', problem: 'Weak password choices.', tech: ['C', 'GTK'] },
  { name: 'IDOR Testing Lab', category: 'Labs', text: 'A lab for practising access control testing.', problem: 'Insecure direct object references.', tech: ['Web security'] },
  { name: 'Keed Loan Breach Investigation', category: 'Forensics', text: 'A forensic investigation of a breach case.', problem: 'Reconstructing what happened from evidence.', tech: ['Digital forensics'] },
  { name: 'E-commerce Storefront', category: 'Development', text: 'A storefront with live inventory and an admin dashboard.', problem: 'Managing products and stock.', tech: ['Web development'] },
]
export const skills: [string, string][] = [
  ['Web application security', 'OWASP labs, access control and IDOR testing'],
  ['API security', 'GraphQL scanning'],
  ['Penetration testing', 'Hack The Box machines and CTF practice'],
  ['Linux security', 'Study of public kernel CVEs'],
  ['Network security', 'Networking coursework'],
  ['Programming', 'Python and C'],
  ['Digital forensics', 'Coursework and case investigation'],
]
export const likes: [string, string][] = [
  ['Breaking into lab machines', 'I work through Hack The Box machines, following an attack from the first foothold to privilege escalation.'],
  ['Playing CTFs', 'I compete across web, forensics, cryptography, reversing and pwn, including with team Visored.'],
  ['Learning every day', 'On TryHackMe I have kept a learning streak of over 460 days and reached the top 2% globally.'],
  ['Building tools', 'When a task repeats, I like writing a Python or Bash tool for it.'],
  ['Attacker and detective', 'I enjoy both finding a way in and piecing together what happened from the evidence.'],
  ['Home lab practice', 'I am building a laptop-based lab to practise monitoring and detection.'],
]
