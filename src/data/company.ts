export const company = {
  legalName: 'QBI LABS CO. - SMC LIMITED',
  shortName: 'QbiLabs',
  location: 'Worldwide',
  email: 'alsekx@gmail.com',
  emailHref: 'https://mail.google.com/mail/?view=cm&fs=1&to=alsekx%40gmail.com',
  phone: '0761439068',
  phoneHref: 'tel:0761439068',
  social: {
    tiktok: 'https://www.tiktok.com/@qbilabs',
    instagram: 'https://www.instagram.com/qbilabs/',
    x: 'https://x.com/qbilabs',
  },
  koddlyUrl: 'https://koddly.ug',
};

export const services = [
  {
    n: '01',
    title: 'Software development',
    body: 'Custom systems, apps, and platforms.',
    image: '/images/service-software.jpg',
    alt: 'A woman developer and a senior engineer writing software on laptops',
  },
  {
    n: '02',
    title: 'Systems integration',
    body: 'Connect software, networks, and existing tools.',
    image: '/images/service-integration.jpg',
    alt: 'A network engineer with cornrows connecting switches in a high-visibility vest',
  },
  {
    n: '03',
    title: 'Security, cloud, and data',
    body: 'Protect systems, run cloud workloads, and manage data.',
    image: '/images/service-security.jpg',
    alt: 'A security analyst monitoring cloud maps, network graphs, and a lock on operations screens',
  },
  {
    n: '04',
    title: 'Infrastructure',
    body: 'Hardware, servers, networks, and licensing.',
    image: '/images/service-infrastructure.jpg',
    alt: 'A data room with server racks, switches, and blue network cabling',
  },
  {
    n: '05',
    title: 'Managed IT support',
    body: 'Support, maintenance, and day-to-day operations.',
    image: '/images/service-support.jpg',
    alt: 'A senior IT technician helping a young colleague at a laptop',
  },
  {
    n: '06',
    title: 'Consultancy',
    body: 'Advice on what to build, fix, and run.',
    image: '/images/service-consultancy.jpg',
    alt: 'A senior consultant and a colleague in a hijab reviewing a systems architecture plan',
  },
  {
    n: '07',
    title: 'Training',
    body: 'Train teams so systems stay usable after handover.',
    image: '/images/service-training.jpg',
    alt: 'A trainer walking a mixed-age team through a systems diagram on a large display',
  },
] as const;

export const engagement = [
  {
    title: 'Project work',
    body: 'Build or deploy, then hand over with support.',
  },
  {
    title: 'Managed services',
    body: 'Ongoing support and operations.',
  },
  {
    title: 'Embedded teams',
    body: 'Specialists working with your team.',
  },
  {
    title: 'Outsourced IT',
    body: 'Part or all of the IT function.',
  },
] as const;

export const landingStats = [
  { value: '07', label: 'Service lines across software, infrastructure, and IT operations' },
  { value: '02', label: 'Proprietary products: Koddly and Stiz' },
  { value: '04', label: 'Ways to engage, from project work to outsourced IT' },
] as const;
