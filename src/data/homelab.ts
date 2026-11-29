// Homelab inventory. Edit this file to update /homelab/; the page layout reads from it.
//
// Rules:
// - Only list things that exist and that the owner has confirmed. New or unconfirmed entries go
//   in with `verified: false`: they render in `astro dev` with an "Unverified" label and are left
//   out of production builds.
// - Omit unknown specs rather than guessing. Empty fields never render.
// - Links go to official public project pages only, never to a management interface.
// - Never add IP addresses, VLAN IDs, hostnames, ports, serial numbers, MAC addresses, VPN
//   endpoints or physical layout.

export type ExperimentStatus = 'planned' | 'in-progress' | 'completed';
export type ServiceCategory = 'core' | 'media' | 'build';

export interface Hardware {
  name: string;
  role: string;
  /** Known specs only, e.g. "Intel Core i9". */
  details?: string[];
  verified: boolean;
}

export interface Service {
  name: string;
  purpose: string;
  /** Official public project page. */
  href?: string;
  category: ServiceCategory;
  verified: boolean;
}

export interface Experiment {
  title: string;
  summary: string;
  status: ExperimentStatus;
  /** Slug of a related note. Linked only once that note is published. */
  noteSlug?: string;
  verified: boolean;
}

export interface NetworkNode {
  label: string;
  children?: NetworkNode[];
}

export interface NetworkLink {
  /** Which segment, e.g. "Internet → UDM Pro". */
  link: string;
  speed: string;
}

export interface Homelab {
  /** Set by hand (YYYY-MM-DD) when the inventory was last checked. Omit to hide. */
  lastReviewed?: string;
  intro: string;
  hardware: Hardware[];
  services: Service[];
  /** Conceptual overview, not a wiring map. */
  network: NetworkNode;
  /** Link speeds per segment. Speeds only, never ports or addressing. */
  networkLinks?: NetworkLink[];
  experiments: Experiment[];
}

export const homelab: Homelab = {
  lastReviewed: '2026-11-29',
  intro:
    'My homelab is where I experiment with infrastructure, self-hosted services, and automation. A Dell PowerEdge T640 running Unraid handles storage and media, and a 2 Gbps symmetrical connection feeds a 2.5G/10G local network.',

  hardware: [
    {
      name: 'Dell PowerEdge T640',
      role: 'Main server',
      details: [
        'Unraid',
        '2× Intel Xeon Gold 6148 (20 cores each)',
        '96 GB DDR4 ECC',
        '8 SATA HDDs, about 98 TB raw',
        'storage and self-hosted workloads',
        '10G SFP+ network link',
      ],
      verified: true,
    },
    {
      name: 'Dell OptiPlex',
      role: 'Windows test machine',
      details: ['Windows 11 Pro'],
      verified: true,
    },
    {
      name: '2019 MacBook Pro',
      role: 'Self-hosted GitHub Actions runner',
      details: ['Intel Core i9', '16 GB RAM'],
      verified: true,
    },
    {
      name: 'UniFi Dream Machine Pro',
      role: 'Network gateway',
      details: ['2 Gbps symmetrical WAN'],
      verified: true,
    },
    {
      name: 'TP-Link Deco BE23 ×3',
      role: 'Wireless access',
      details: [
        'Wi-Fi 7, dual-band',
        'Access point mode, Ethernet backhaul',
        '2.5 GbE wired uplink',
      ],
      verified: true,
    },
    {
      name: 'Unmanaged multi-gig switch',
      role: 'Core switch',
      details: ['4× 2.5 GbE, 2× 10G SFP+', 'Cat5e cabling'],
      verified: true,
    },
  ],

  services: [
    {
      name: 'Unraid',
      purpose: 'Server OS for storage, containers and VMs',
      href: 'https://unraid.net/',
      category: 'core',
      verified: true,
    },
    {
      name: 'UniFi',
      purpose: 'Gateway, firewall and DHCP',
      href: 'https://ui.com/',
      category: 'core',
      verified: true,
    },
    {
      name: 'Plex',
      purpose: 'Media server',
      href: 'https://www.plex.tv/',
      category: 'media',
      verified: true,
    },
    {
      name: 'Sonarr',
      purpose: 'TV library management',
      href: 'https://sonarr.tv/',
      category: 'media',
      verified: true,
    },
    {
      name: 'Radarr',
      purpose: 'Movie library management',
      href: 'https://radarr.video/',
      category: 'media',
      verified: true,
    },
    {
      name: 'GitHub Actions',
      purpose: 'Self-hosted macOS runner for build and test workflows',
      href: 'https://docs.github.com/en/actions/hosting-your-own-runners',
      category: 'build',
      verified: true,
    },
  ],

  network: {
    label: 'Internet · 2 Gbps symmetrical',
    children: [
      {
        label: 'UniFi Dream Machine Pro',
        children: [
          {
            label: 'Core switch · 10G SFP+ uplink',
            children: [
              { label: 'Unraid server · 10G SFP+' },
              { label: 'Deco BE23 ×3 · 2.5G each' },
              { label: 'Development and test devices' },
            ],
          },
        ],
      },
    ],
  },

  networkLinks: [
    { link: 'Internet → UDM Pro', speed: '2 Gbps symmetrical' },
    { link: 'UDM Pro → core switch', speed: '10G SFP+' },
    { link: 'Core switch → Unraid server', speed: '10G SFP+' },
    { link: 'Core switch → Deco BE23 ×3', speed: "2.5G each, the Deco's max port speed" },
  ],

  experiments: [
    {
      title: 'Automated macOS and Windows testing',
      summary: 'Running automated tests on real macOS and Windows machines.',
      status: 'completed',
      verified: true,
    },
    {
      title: 'Intel Arc hardware transcoding',
      summary: 'Evaluating an Intel Arc GPU for media transcoding.',
      status: 'planned',
      verified: true,
    },
    {
      title: 'UPS sizing and automatic shutdown',
      summary: 'Sizing a UPS for the rack and shutting down cleanly on power loss.',
      status: 'planned',
      verified: true,
    },
  ],
};
