
'use client';
import { useState } from 'react';
import Link from 'next/link';

interface ProductDetail {
  id: number;
  name: string;
  brand: string;
  model: string;
  capacity: string;
  condition: string;
  price: string;
  originalPrice?: string;
  images: string[];
  description: string;
  specs: {
    manufacturer: string;
    model: string;
    capacity: string;
    interface: string;
    formFactor: string;
    sequentialRead: string;
    sequentialWrite: string;
    randomRead: string;
    randomWrite: string;
    endurance: string;
    powerConsumption: string;
    dimensions: string;
    weight: string;
    operatingTemp: string;
    warranty: string;
  };
  compatibility: string[];
  warranty: string;
  alternatePartNumbers: string[];
  inStock: boolean;
  category: string;
}

interface RelatedProduct {
  id: number;
  name: string;
  price: string;
  image: string;
}

export default function ProductDetail({ productId }: { productId: string }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('description');
  const [quantity, setQuantity] = useState(1);

  const getProductById = (id: string): ProductDetail | null => {
    const products: { [key: string]: ProductDetail } = {
      // Original products (1-6)
      '1': {
        id: 1,
        name: 'Samsung 980 PRO NVMe SSD',
        brand: 'Samsung',
        model: '980 PRO',
        capacity: '1TB',
        condition: 'Brand New',
        price: '₹12,999',
        originalPrice: '₹15,999',
        images: [
          'https://readdy.ai/api/search-image?query=Samsung%20980%20PRO%20NVMe%20SSD%20drive%20on%20clean%20white%20background%2C%20professional%20product%20photography%2C%20sleek%20black%20M.2%20form%20factor%2C%20premium%20storage%20device%2C%20studio%20lighting%20with%20multiple%20angles&width=600&height=600&seq=samsung-980-pro-detail-1&orientation=squarish',
          'https://readdy.ai/api/search-image?query=Samsung%20980%20PRO%20NVMe%20SSD%20close-up%20view%20showing%20connectors%20and%20chips%2C%20detailed%20product%20photography%2C%20M.2%20connector%20visible%2C%20professional%20studio%20lighting&width=600&height=600&seq=samsung-980-pro-detail-2&orientation=squarish',
          'https://readdy.ai/api/search-image?query=Samsung%20980%20PRO%20NVMe%20SSD%20packaging%20and%20contents%2C%20retail%20box%20with%20SSD%20visible%2C%20professional%20unboxing%20photography%2C%20clean%20white%20background&width=600&height=600&seq=samsung-980-pro-detail-3&orientation=squarish'
        ],
        description: 'The Samsung 980 PRO delivers exceptional performance for demanding applications. Built with Samsung V-NAND technology and featuring PCIe 4.0 interface, this SSD provides blazing-fast speeds for gaming, content creation, and professional workloads.',
        specs: {
          manufacturer: 'Samsung Electronics',
          model: '980 PRO',
          capacity: '1TB (1,000,000,000,000 bytes)',
          interface: 'PCIe Gen 4.0 x4, NVMe 1.3c',
          formFactor: 'M.2 2280',
          sequentialRead: 'Up to 7,000 MB/s',
          sequentialWrite: 'Up to 5,000 MB/s',
          randomRead: 'Up to 1,000K IOPS',
          randomWrite: 'Up to 1,000K IOPS',
          endurance: '600 TBW',
          powerConsumption: '6.8W (Active), 30mW (Idle)',
          dimensions: '80.15 x 22.15 x 2.38 mm',
          weight: '8.5g',
          operatingTemp: '0°C to 70°C',
          warranty: '5-Year Limited Warranty'
        },
        compatibility: [
          'Desktop PCs with M.2 slot',
          'Gaming laptops',
          'Workstations',
          'Compatible motherboards with PCIe 4.0',
          'PlayStation 5 (with heatsink)',
          'High-end gaming systems'
        ],
        warranty: '5-Year manufacturer warranty with worldwide support. Includes Samsung Magician software for drive management and optimization.',
        alternatePartNumbers: ['MZ-V8P1T0BW', 'MZ-V8P1T0B/AM', 'Samsung-980PRO-1TB'],
        inStock: true,
        category: 'SSD'
      },
      
      // Chennai products (101-108)
      '101': {
        id: 101,
        name: 'Samsung 980 PRO NVMe SSD',
        brand: 'Samsung',
        model: '980 PRO',
        capacity: '1TB',
        condition: 'Brand New',
        price: '₹12,999',
        originalPrice: '₹15,999',
        images: [
          'https://readdy.ai/api/search-image?query=Samsung%20980%20PRO%20NVMe%20SSD%20drive%20on%20clean%20white%20background%2C%20professional%20product%20photography%2C%20sleek%20black%20M.2%20form%20factor%2C%20premium%20storage%20device%2C%20studio%20lighting%20with%20multiple%20angles&width=600&height=600&seq=samsung-980-pro-101-1&orientation=squarish',
          'https://readdy.ai/api/search-image?query=Samsung%20980%20PRO%20NVMe%20SSD%20close-up%20view%20showing%20connectors%20and%20chips%2C%20detailed%20product%20photography%2C%20M.2%20connector%20visible%2C%20professional%20studio%20lighting&width=600&height=600&seq=samsung-980-pro-101-2&orientation=squarish',
          'https://readdy.ai/api/search-image?query=Samsung%20980%20PRO%20NVMe%20SSD%20packaging%20and%20contents%2C%20retail%20box%20with%20SSD%20visible%2C%20professional%20unboxing%20photography%2C%20clean%20white%20background&width=600&height=600&seq=samsung-980-pro-101-3&orientation=squarish'
        ],
        description: 'The Samsung 980 PRO delivers exceptional performance for demanding applications. Built with Samsung V-NAND technology and featuring PCIe 4.0 interface, this SSD provides blazing-fast speeds for gaming, content creation, and professional workloads.',
        specs: {
          manufacturer: 'Samsung Electronics',
          model: '980 PRO',
          capacity: '1TB (1,000,000,000,000 bytes)',
          interface: 'PCIe Gen 4.0 x4, NVMe 1.3c',
          formFactor: 'M.2 2280',
          sequentialRead: 'Up to 7,000 MB/s',
          sequentialWrite: 'Up to 5,000 MB/s',
          randomRead: 'Up to 1,000K IOPS',
          randomWrite: 'Up to 1,000K IOPS',
          endurance: '600 TBW',
          powerConsumption: '6.8W (Active), 30mW (Idle)',
          dimensions: '80.15 x 22.15 x 2.38 mm',
          weight: '8.5g',
          operatingTemp: '0°C to 70°C',
          warranty: '5-Year Limited Warranty'
        },
        compatibility: [
          'Desktop PCs with M.2 slot',
          'Gaming laptops',
          'Workstations',
          'Compatible motherboards with PCIe 4.0',
          'PlayStation 5 (with heatsink)',
          'High-end gaming systems'
        ],
        warranty: '5-Year manufacturer warranty with worldwide support. Includes Samsung Magician software for drive management and optimization.',
        alternatePartNumbers: ['MZ-V8P1T0BW', 'MZ-V8P1T0B/AM', 'Samsung-980PRO-1TB'],
        inStock: true,
        category: 'SSD'
      },
      '102': {
        id: 102,
        name: 'Western Digital Black SN850X',
        brand: 'Western Digital',
        model: 'Black SN850X',
        capacity: '2TB',
        condition: 'Brand New',
        price: '₹18,499',
        originalPrice: '₹22,999',
        images: [
          'https://readdy.ai/api/search-image?query=Western%20Digital%20Black%20SN850X%20NVMe%20SSD%20on%20white%20background%2C%20professional%20product%20shot%2C%20black%20gaming%20SSD%20with%20heatsink%2C%20high-performance%20storage%2C%20studio%20photography&width=600&height=600&seq=wd-black-sn850x-102-1&orientation=squarish',
          'https://readdy.ai/api/search-image?query=Western%20Digital%20Black%20SN850X%20close-up%20view%20showing%20gaming%20RGB%20heatsink%2C%20premium%20gaming%20storage%20device%2C%20professional%20product%20photography&width=600&height=600&seq=wd-black-sn850x-102-2&orientation=squarish',
          'https://readdy.ai/api/search-image?query=Western%20Digital%20Black%20SN850X%20packaging%20with%20gaming%20branding%2C%20retail%20box%20showing%20performance%20specifications%2C%20professional%20unboxing%20shot&width=600&height=600&seq=wd-black-sn850x-102-3&orientation=squarish'
        ],
        description: 'The WD_BLACK SN850X NVMe SSD is built for intense gaming and demanding creative workflows. With PCIe Gen4 technology, this drive delivers exceptional performance and speeds up to 7,300 MB/s for competitive gaming and content creation.',
        specs: {
          manufacturer: 'Western Digital Corporation',
          model: 'WD_BLACK SN850X',
          capacity: '2TB (2,000,000,000,000 bytes)',
          interface: 'PCIe Gen 4.0 x4, NVMe 1.4',
          formFactor: 'M.2 2280',
          sequentialRead: 'Up to 7,300 MB/s',
          sequentialWrite: 'Up to 6,600 MB/s',
          randomRead: 'Up to 1,200K IOPS',
          randomWrite: 'Up to 1,100K IOPS',
          endurance: '1,200 TBW',
          powerConsumption: '8.5W (Active), 50mW (Idle)',
          dimensions: '80.0 x 22.0 x 8.38 mm',
          weight: '9.5g',
          operatingTemp: '0°C to 85°C',
          warranty: '5-Year Limited Warranty'
        },
        compatibility: [
          'Gaming desktops and laptops',
          'PlayStation 5 compatible',
          'High-end workstations',
          'Content creation systems',
          'PCIe 4.0 motherboards',
          'DirectStorage supported games'
        ],
        warranty: '5-Year limited warranty with WD SSD Dashboard software for monitoring and maintenance. Includes RGB lighting control for compatible systems.',
        alternatePartNumbers: ['WDS200T2X0E', 'WD-SN850X-2TB', 'WD_BLACK-SN850X-2TB'],
        inStock: true,
        category: 'SSD'
      },
      '103': {
        id: 103,
        name: 'Seagate IronWolf Pro HDD',
        brand: 'Seagate',
        model: 'IronWolf Pro',
        capacity: '8TB',
        condition: 'Brand New',
        price: '₹24,999',
        originalPrice: '₹28,999',
        images: [
          'https://readdy.ai/api/search-image?query=Seagate%20IronWolf%20Pro%208TB%20hard%20drive%20on%20clean%20white%20background%2C%20professional%20NAS%20storage%20device%2C%20silver%20and%20black%20enterprise%20HDD%2C%203.5%20inch%20form%20factor&width=600&height=600&seq=seagate-ironwolf-103-1&orientation=squarish',
          'https://readdy.ai/api/search-image?query=Seagate%20IronWolf%20Pro%20hard%20drive%20showing%20SATA%20connections%20and%20PCB%2C%20detailed%20enterprise%20storage%20photography%2C%20professional%20angle&width=600&height=600&seq=seagate-ironwolf-103-2&orientation=squarish',
          'https://readdy.ai/api/search-image?query=Seagate%20IronWolf%20Pro%20packaging%20with%20NAS%20branding%2C%20retail%20box%20showing%20enterprise%20features%2C%20professional%20product%20shot&width=600&height=600&seq=seagate-ironwolf-103-3&orientation=squarish'
        ],
        description: 'The Seagate IronWolf Pro is purpose-built for multi-user NAS environments. Engineered for creative professionals and businesses that require robust, reliable storage with 24/7 operation capability and superior performance.',
        specs: {
          manufacturer: 'Seagate Technology',
          model: 'IronWolf Pro ST8000NE001',
          capacity: '8TB (8,000,000,000,000 bytes)',
          interface: 'SATA 6Gb/s',
          formFactor: '3.5-inch',
          sequentialRead: 'Up to 214 MB/s',
          sequentialWrite: 'Up to 214 MB/s',
          randomRead: 'Up to 160 IOPS',
          randomWrite: 'Up to 180 IOPS',
          endurance: '300 TB/year workload',
          powerConsumption: '8.4W (Operating), 5.0W (Idle)',
          dimensions: '147 x 101.85 x 26.11 mm',
          weight: '720g',
          operatingTemp: '0°C to 60°C',
          warranty: '5-Year Limited Warranty'
        },
        compatibility: [
          'NAS systems (1-24 bays)',
          'Synology NAS devices',
          'QNAP NAS systems',
          'Network storage appliances',
          'Small business servers',
          'Creative workstations'
        ],
        warranty: '5-Year limited warranty with Rescue Data Recovery Services included. Compatible with IronWolf Health Management for proactive monitoring.',
        alternatePartNumbers: ['ST8000NE001', 'ST8000NE0001', 'IronWolf-Pro-8TB'],
        inStock: true,
        category: 'HDD'
      },
      '104': {
        id: 104,
        name: 'Kingston NV2 NVMe SSD',
        brand: 'Kingston',
        model: 'NV2',
        capacity: '500GB',
        condition: 'Brand New',
        price: '₹3,499',
        originalPrice: '₹4,499',
        images: [
          'https://readdy.ai/api/search-image?query=Kingston%20NV2%20NVMe%20SSD%20on%20white%20background%2C%20budget-friendly%20M.2%20storage%20drive%2C%20blue%20and%20black%20design%2C%20compact%20form%20factor%2C%20professional%20product%20photography&width=600&height=600&seq=kingston-nv2-104-1&orientation=squarish',
          'https://readdy.ai/api/search-image?query=Kingston%20NV2%20SSD%20showing%20M.2%20connector%20pins%20and%20components%2C%20detailed%20product%20photography%2C%20budget%20storage%20solution&width=600&height=600&seq=kingston-nv2-104-2&orientation=squarish',
          'https://readdy.ai/api/search-image?query=Kingston%20NV2%20retail%20packaging%20with%20value%20branding%2C%20affordable%20SSD%20solution%20box%2C%20professional%20retail%20photography&width=600&height=600&seq=kingston-nv2-104-3&orientation=squarish'
        ],
        description: 'Kingston NV2 PCIe 4.0 NVMe SSD is a substantial storage solution that offers read/write speeds of up to 3,500/2,100MB/s, which is 6x faster than a traditional hard drive. NV2 is designed for users seeking an efficient and affordable upgrade.',
        specs: {
          manufacturer: 'Kingston Technology',
          model: 'Kingston NV2',
          capacity: '500GB (500,000,000,000 bytes)',
          interface: 'PCIe Gen 4.0 x4, NVMe 1.4',
          formFactor: 'M.2 2280',
          sequentialRead: 'Up to 3,500 MB/s',
          sequentialWrite: 'Up to 2,100 MB/s',
          randomRead: 'Up to 230K IOPS',
          randomWrite: 'Up to 180K IOPS',
          endurance: '160 TBW',
          powerConsumption: '4.5W (Active), 25mW (Idle)',
          dimensions: '80.0 x 22.0 x 2.1 mm',
          weight: '7g',
          operatingTemp: '0°C to 70°C',
          warranty: '3-Year Limited Warranty'
        },
        compatibility: [
          'Desktop PCs with M.2 slot',
          'Laptops with NVMe support',
          'Gaming systems',
          'Budget workstations',
          'Ultrabooks',
          'Mini PCs'
        ],
        warranty: '3-Year limited warranty with Kingston SSD Manager software for monitoring and firmware updates.',
        alternatePartNumbers: ['SNV2S/500G', 'Kingston-NV2-500GB', 'NV2-500G'],
        inStock: true,
        category: 'SSD'
      },
      '105': {
        id: 105,
        name: 'QNAP TS-464 NAS Server',
        brand: 'QNAP',
        model: 'TS-464',
        capacity: '4-Bay',
        condition: 'Brand New',
        price: '₹45,999',
        originalPrice: '₹52,999',
        images: [
          'https://readdy.ai/api/search-image?query=QNAP%20TS-464%204-bay%20NAS%20server%20on%20white%20background%2C%20professional%20network%20storage%20device%2C%20sleek%20white%20tower%20design%2C%20enterprise%20storage%20solution%2C%20studio%20lighting%20with%20multiple%20angles&width=600&height=600&seq=qnap-ts464-105-1&orientation=squarish',
          'https://readdy.ai/api/search-image?query=QNAP%20TS-464%20NAS%20rear%20panel%20view%20showing%20ports%20and%20connections%2C%20professional%20product%20photography%2C%20network%20ports%20and%20USB%20connections%20visible&width=600&height=600&seq=qnap-ts464-105-2&orientation=squarish',
          'https://readdy.ai/api/search-image?query=QNAP%20TS-464%20NAS%20with%20drive%20bays%20open%2C%20showing%20internal%20structure%2C%20professional%20storage%20device%20photography%2C%20clean%20white%20background&width=600&height=600&seq=qnap-ts464-105-3&orientation=squarish'
        ],
        description: 'The QNAP TS-464 is a powerful 4-bay NAS server designed for small businesses and power users. Featuring an Intel Celeron N5105 quad-core processor and comprehensive storage management capabilities, it delivers reliable network storage solutions with advanced features.',
        specs: {
          manufacturer: 'QNAP Systems Inc.',
          model: 'TS-464',
          capacity: '4-Bay (diskless)',
          interface: '2x Gigabit Ethernet',
          formFactor: 'Desktop Tower',
          sequentialRead: 'Up to 236 MB/s',
          sequentialWrite: 'Up to 231 MB/s',
          randomRead: 'N/A (Depends on drives)',
          randomWrite: 'N/A (Depends on drives)',
          endurance: 'N/A',
          powerConsumption: '33W (Operation), 16W (Sleep)',
          dimensions: '224 x 186 x 167 mm',
          weight: '2.9 kg',
          operatingTemp: '0°C to 40°C',
          warranty: '2-Year Limited Warranty'
        },
        compatibility: [
          'Windows 10/11',
          'macOS 10.15 or later',
          'Linux distributions',
          'Mobile apps (iOS/Android)',
          'DLNA/UPnP devices',
          'Cloud backup services'
        ],
        warranty: '2-Year manufacturer warranty with global support. Includes QTS operating system, comprehensive backup solutions, and multimedia streaming capabilities.',
        alternatePartNumbers: ['TS-464-4G', 'QNAP-TS464', 'TS464-NAS'],
        inStock: true,
        category: 'NAS'
      },
      '106': {
        id: 106,
        name: 'Crucial MX4 SATA SSD',
        brand: 'Crucial',
        model: 'MX4',
        capacity: '1TB',
        condition: 'Refurbished',
        price: '₹6,999',
        originalPrice: '₹9,999',
        images: [
          'https://readdy.ai/api/search-image?query=Crucial%20MX4%201TB%20SATA%20SSD%20on%20clean%20white%20background%2C%20reliable%202.5%20inch%20solid%20state%20drive%2C%20blue%20and%20gray%20design%2C%20mainstream%20storage%20solution&width=600&height=600&seq=crucial-mx4-106-1&orientation=squarish',
          'https://readdy.ai/api/search-image?query=Crucial%20MX4%20SSD%20showing%20SATA%20connectors%20and%20metal%20casing%2C%20professional%20refurbished%20storage%20device%20photography&width=600&height=600&seq=crucial-mx4-106-2&orientation=squarish',
          'https://readdy.ai/api/search-image?query=Crucial%20MX4%20SSD%20with%20original%20packaging%2C%20refurbished%20condition%20labeling%2C%20reliable%20storage%20upgrade%20solution&width=600&height=600&seq=crucial-mx4-106-3&orientation=squarish'
        ],
        description: 'The Crucial MX4 SSD delivers instant performance with sequential reads up to 560 MB/s. With Micron 3D NAND technology, the MX4 provides a solid foundation for everyday computing, gaming, and professional applications.',
        specs: {
          manufacturer: 'Crucial (Micron Technology)',
          model: 'Crucial MX4',
          capacity: '1TB (1,000,000,000,000 bytes)',
          interface: 'SATA III 6.0 Gb/s',
          formFactor: '2.5-inch (7mm)',
          sequentialRead: 'Up to 560 MB/s',
          sequentialWrite: 'Up to 510 MB/s',
          randomRead: 'Up to 95K IOPS',
          randomWrite: 'Up to 90K IOPS',
          endurance: '200 TBW',
          powerConsumption: '2.0W (Active), 75mW (Idle)',
          dimensions: '100.45 x 69.85 x 7.0 mm',
          weight: '40g',
          operatingTemp: '0°C to 70°C',
          warranty: '5-Year Limited Warranty'
        },
        compatibility: [
          'Desktop PCs with 2.5" SATA bay',
          'Laptops with SATA III support',
          'Gaming consoles (PS4, Xbox)',
          'External enclosures',
          'Legacy systems upgrade',
          'SATA-based servers'
        ],
        warranty: '5-Year limited warranty even on refurbished units. Includes Crucial Storage Executive software for drive monitoring and optimization.',
        alternatePartNumbers: ['CT1000MX4SSD1', 'MX4-1TB-SATA', 'Crucial-MX4-1000GB'],
        inStock: true,
        category: 'SSD'
      },
      '107': {
        id: 107,
        name: 'Synology DS923+ NAS',
        brand: 'Synology',
        model: 'DS923+',
        capacity: '4-Bay',
        condition: 'Brand New',
        price: '₹67,999',
        originalPrice: '₹74,999',
        images: [
          'https://readdy.ai/api/search-image?query=Synology%20DS923%20%204-bay%20NAS%20server%20on%20white%20background%2C%20professional%20network%20attached%20storage%2C%20black%20sleek%20design%2C%20enterprise%20grade%20storage%20solution&width=600&height=600&seq=synology-ds923-107-1&orientation=squarish',
          'https://readdy.ai/api/search-image?query=Synology%20DS923%20%20showing%20rear%20connectivity%20panel%2C%20professional%20NAS%20photography%2C%20multiple%20network%20and%20USB%20ports%20visible&width=600&height=600&seq=synology-ds923-107-2&orientation=squarish',
          'https://readdy.ai/api/search-image?query=Synology%20DS923%20%20with%20drive%20bays%20open%2C%20internal%20bay%20structure%20visible%2C%20premium%20NAS%20server%20construction&width=600&height=600&seq=synology-ds923-107-3&orientation=squarish'
        ],
        description: 'The Synology DiskStation DS923+ is a compact yet powerful 4-bay NAS solution designed for growing businesses and tech enthusiasts. Powered by AMD Ryzen processor, it delivers outstanding performance for file sharing, data backup, and multimedia streaming.',
        specs: {
          manufacturer: 'Synology Inc.',
          model: 'DS923+',
          capacity: '4-Bay (diskless)',
          interface: '2x Gigabit Ethernet',
          formFactor: 'Desktop Tower',
          sequentialRead: 'Up to 247 MB/s',
          sequentialWrite: 'Up to 244 MB/s',
          randomRead: 'N/A (Depends on drives)',
          randomWrite: 'N/A (Depends on drives)',
          endurance: 'N/A',
          powerConsumption: '32W (HDD), 42W (SSD)',
          dimensions: '166 x 199 x 223 mm',
          weight: '2.3 kg',
          operatingTemp: '0°C to 40°C',
          warranty: '3-Year Limited Warranty'
        },
        compatibility: [
          'Windows 7 and later',
          'macOS 10.12 and later',
          'Ubuntu 16.04 and later',
          'Mobile apps (iOS/Android)',
          'Docker containers',
          'Virtual Machine Manager'
        ],
        warranty: '3-Year limited warranty with global support. Includes DSM operating system, comprehensive backup solutions, and advanced security features.',
        alternatePartNumbers: ['DS923+', 'Synology-DS923Plus', 'DS923PLUS'],
        inStock: true,
        category: 'NAS'
      },
      '108': {
        id: 108,
        name: 'Intel Optane SSD P5800X',
        brand: 'Intel',
        model: 'Optane P5800X',
        capacity: '800GB',
        condition: 'Brand New',
        price: '₹89,999',
        originalPrice: '₹99,999',
        images: [
          'https://readdy.ai/api/search-image?query=Intel%20Optane%20P5800X%20enterprise%20SSD%20on%20white%20background%2C%20professional%20data%20center%20storage%2C%20premium%20silver%20and%20blue%20design%2C%20high-performance%20storage%20device&width=600&height=600&seq=intel-optane-108-1&orientation=squarish',
          'https://readdy.ai/api/search-image?query=Intel%20Optane%20P5800X%20showing%20U.2%20connector%20and%20enterprise%20design%2C%20professional%20data%20center%20photography%2C%20premium%20storage%20solution&width=600&height=600&seq=intel-optane-108-2&orientation=squarish',
          'https://readdy.ai/api/search-image?query=Intel%20Optane%20P5800X%20enterprise%20packaging%20with%20data%20center%20branding%2C%20professional%20server%20storage%20solution&width=600&height=600&seq=intel-optane-108-3&orientation=squarish'
        ],
        description: 'Intel Optane SSD P5800X delivers breakthrough performance and endurance for the most demanding data center workloads. Built with Intel Optane technology, it provides ultra-low latency and exceptional reliability for mission-critical applications.',
        specs: {
          manufacturer: 'Intel Corporation',
          model: 'Optane SSD P5800X',
          capacity: '800GB (800,000,000,000 bytes)',
          interface: 'PCIe Gen 4.0 x4, NVMe 1.3',
          formFactor: 'U.2 15mm',
          sequentialRead: 'Up to 7,200 MB/s',
          sequentialWrite: 'Up to 6,200 MB/s',
          randomRead: 'Up to 1,500K IOPS',
          randomWrite: 'Up to 1,400K IOPS',
          endurance: '27.4 PBW (Petabytes Written)',
          powerConsumption: '18W (Active), 5W (Idle)',
          dimensions: '100.2 x 69.85 x 15.0 mm',
          weight: '150g',
          operatingTemp: '0°C to 70°C',
          warranty: '5-Year Limited Warranty'
        },
        compatibility: [
          'Enterprise servers',
          'Data center infrastructure',
          'High-performance workstations',
          'Storage appliances',
          'Cloud computing platforms',
          'Mission-critical applications'
        ],
        warranty: '5-Year limited warranty with enterprise-grade support. Includes Intel Memory and Storage Tool for advanced management and monitoring.',
        alternatePartNumbers: ['SSDPE21K800GA01', 'P5800X-800GB', 'Intel-Optane-P5800X'],
        inStock: true,
        category: 'SSD'
      },

      // Bangalore products (201-208) - Similar structure with unique product IDs
      '201': {
        id: 201,
        name: 'Samsung 980 PRO NVMe SSD',
        brand: 'Samsung',
        model: '980 PRO',
        capacity: '1TB',
        condition: 'Brand New',
        price: '₹12,999',
        originalPrice: '₹15,999',
        images: [
          'https://readdy.ai/api/search-image?query=Samsung%20980%20PRO%20NVMe%20SSD%20drive%20on%20clean%20white%20background%2C%20professional%20product%20photography%2C%20sleek%20black%20M.2%20form%20factor%2C%20premium%20storage%20device%2C%20studio%20lighting%20with%20multiple%20angles&width=600&height=600&seq=samsung-980-pro-201-1&orientation=squarish',
          'https://readdy.ai/api/search-image?query=Samsung%20980%20PRO%20NVMe%20SSD%20close-up%20view%20showing%20connectors%20and%20chips%2C%20detailed%20product%20photography%2C%20M.2%20connector%20visible%2C%20professional%20studio%20lighting&width=600&height=600&seq=samsung-980-pro-201-2&orientation=squarish',
          'https://readdy.ai/api/search-image?query=Samsung%20980%20PRO%20NVMe%20SSD%20packaging%20and%20contents%2C%20retail%20box%20with%20SSD%20visible%2C%20professional%20unboxing%20photography%2C%20clean%20white%20background&width=600&height=600&seq=samsung-980-pro-201-3&orientation=squarish'
        ],
        description: 'The Samsung 980 PRO delivers exceptional performance for demanding applications. Built with Samsung V-NAND technology and featuring PCIe 4.0 interface, this SSD provides blazing-fast speeds for gaming, content creation, and professional workloads.',
        specs: {
          manufacturer: 'Samsung Electronics',
          model: '980 PRO',
          capacity: '1TB (1,000,000,000,000 bytes)',
          interface: 'PCIe Gen 4.0 x4, NVMe 1.3c',
          formFactor: 'M.2 2280',
          sequentialRead: 'Up to 7,000 MB/s',
          sequentialWrite: 'Up to 5,000 MB/s',
          randomRead: 'Up to 1,000K IOPS',
          randomWrite: 'Up to 1,000K IOPS',
          endurance: '600 TBW',
          powerConsumption: '6.8W (Active), 30mW (Idle)',
          dimensions: '80.15 x 22.15 x 2.38 mm',
          weight: '8.5g',
          operatingTemp: '0°C to 70°C',
          warranty: '5-Year Limited Warranty'
        },
        compatibility: [
          'Desktop PCs with M.2 slot',
          'Gaming laptops',
          'Workstations',
          'Compatible motherboards with PCIe 4.0',
          'PlayStation 5 (with heatsink)',
          'High-end gaming systems'
        ],
        warranty: '5-Year manufacturer warranty with worldwide support. Includes Samsung Magician software for drive management and optimization.',
        alternatePartNumbers: ['MZ-V8P1T0BW', 'MZ-V8P1T0B/AM', 'Samsung-980PRO-1TB'],
        inStock: true,
        category: 'SSD'
      },
      '206': {
        id: 206,
        name: 'Crucial MX4 SATA SSD',
        brand: 'Crucial',
        model: 'MX4',
        capacity: '1TB',
        condition: 'Refurbished',
        price: '₹6,999',
        originalPrice: '₹9,999',
        images: [
          'https://readdy.ai/api/search-image?query=Crucial%20MX4%201TB%20SATA%20SSD%20on%20clean%20white%20background%2C%20reliable%202.5%20inch%20solid%20state%20drive%2C%20blue%20and%20gray%20design%2C%20mainstream%20storage%20solution&width=600&height=600&seq=crucial-mx4-206-1&orientation=squarish',
          'https://readdy.ai/api/search-image?query=Crucial%20MX4%20SSD%20showing%20SATA%20connectors%20and%20metal%20casing%2C%20professional%20refurbished%20storage%20device%20photography&width=600&height=600&seq=crucial-mx4-206-2&orientation=squarish',
          'https://readdy.ai/api/search-image?query=Crucial%20MX4%20SSD%20with%20original%20packaging%2C%20refurbished%20condition%20labeling%2C%20reliable%20storage%20upgrade%20solution&width=600&height=600&seq=crucial-mx4-206-3&orientation=squarish'
        ],
        description: 'The Crucial MX4 SSD delivers instant performance with sequential reads up to 560 MB/s. With Micron 3D NAND technology, the MX4 provides a solid foundation for everyday computing, gaming, and professional applications.',
        specs: {
          manufacturer: 'Crucial (Micron Technology)',
          model: 'Crucial MX4',
          capacity: '1TB (1,000,000,000,000 bytes)',
          interface: 'SATA III 6.0 Gb/s',
          formFactor: '2.5-inch (7mm)',
          sequentialRead: 'Up to 560 MB/s',
          sequentialWrite: 'Up to 510 MB/s',
          randomRead: 'Up to 95K IOPS',
          randomWrite: 'Up to 90K IOPS',
          endurance: '200 TBW',
          powerConsumption: '2.0W (Active), 75mW (Idle)',
          dimensions: '100.45 x 69.85 x 7.0 mm',
          weight: '40g',
          operatingTemp: '0°C to 70°C',
          warranty: '5-Year Limited Warranty'
        },
        compatibility: [
          'Desktop PCs with 2.5" SATA bay',
          'Laptops with SATA III support',
          'Gaming consoles (PS4, Xbox)',
          'External enclosures',
          'Legacy systems upgrade',
          'SATA-based servers'
        ],
        warranty: '5-Year limited warranty even on refurbished units. Includes Crucial Storage Executive software for drive monitoring and optimization.',
        alternatePartNumbers: ['CT1000MX4SSD1', 'MX4-1TB-SATA', 'Crucial-MX4-1000GB'],
        inStock: true,
        category: 'SSD'
      }
    };

    // Add similar products for other cities (301-308, 401-408, 501-508, 601-608)
    // Copy base products and adjust IDs
    const baseCityProducts = [101, 102, 103, 104, 105, 106, 107, 108];
    const cities = [
      { prefix: 300, name: 'hyderabad' },
      { prefix: 400, name: 'mumbai' },
      { prefix: 500, name: 'delhi' },
      { prefix: 600, name: 'pune' }
    ];

    cities.forEach(city => {
      baseCityProducts.forEach((baseId, index) => {
        const newId = city.prefix + index + 1;
        const baseProduct = products[baseId.toString()];
        if (baseProduct) {
          products[newId.toString()] = {
            ...baseProduct,
            id: newId,
            images: baseProduct.images.map((img, imgIndex) => 
              img.replace(/seq=([^&]+)/, `seq=${baseProduct.name.toLowerCase().replace(/\s+/g, '-')}-${newId}-${imgIndex + 1}`)
            )
          };
        }
      });
    });

    return products[id] || products['1'];
  };

  const relatedProducts: RelatedProduct[] = [
    {
      id: 102,
      name: 'Western Digital Black SN850X 2TB',
      price: '₹18,499',
      image: 'https://readdy.ai/api/search-image?query=Western%20Digital%20Black%20SN850X%20NVMe%20SSD%20on%20white%20background%2C%20professional%20product%20shot%2C%20black%20gaming%20SSD%2C%20high-performance%20storage&width=200&height=200&seq=wd-related&orientation=squarish'
    },
    {
      id: 103,
      name: 'Seagate IronWolf Pro 8TB',
      price: '₹24,999',
      image: 'https://readdy.ai/api/search-image?query=Seagate%20IronWolf%20Pro%20hard%20drive%20on%20white%20background%2C%20professional%20NAS%20storage%20device%2C%20enterprise%20HDD&width=200&height=200&seq=seagate-related&orientation=squarish'
    },
    {
      id: 104,
      name: 'Kingston NV2 500GB',
      price: '₹3,499',
      image: 'https://readdy.ai/api/search-image?query=Kingston%20NV2%20NVMe%20SSD%20on%20white%20background%2C%20budget-friendly%20storage%20drive%2C%20compact%20form%20factor&width=200&height=200&seq=kingston-related&orientation=squarish'
    }
  ];

  const product = getProductById(productId);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h1>
        <p className="text-gray-600 mb-8">The product you're looking for doesn't exist.</p>
        <Link href="/">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold cursor-pointer whitespace-nowrap">
            Back to Home
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
        <Link href="/" className="hover:text-blue-600 cursor-pointer">Home</Link>
        <i className="ri-arrow-right-s-line w-4 h-4 flex items-center justify-center"></i>
        <Link href="/data-storage" className="hover:text-blue-600 cursor-pointer">{product.category}</Link>
        <i className="ri-arrow-right-s-line w-4 h-4 flex items-center justify-center"></i>
        <span className="text-gray-800">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Product Images */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="mb-4">
              <img
                src={product.images[currentImageIndex]}
                alt={product.name}
                className="w-full h-96 object-cover object-center rounded-lg"
              />
            </div>
            <div className="flex space-x-4 overflow-x-auto">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 cursor-pointer ${
                    currentImageIndex === index ? 'border-blue-500' : 'border-gray-200'
                  }`}
                >
                  <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Info Sidebar */}
        <div className="space-y-6">
          {/* Basic Info */}
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center space-x-2 mb-3">
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                product.condition === 'Brand New' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {product.condition}
              </span>
              {product.inStock && (
                <span className="px-3 py-1 rounded-full text-sm font-semibold bg-blue-100 text-blue-800">
                  In Stock
                </span>
              )}
            </div>

            <h1 className="text-2xl font-bold text-gray-800 mb-2">{product.name}</h1>
            <p className="text-gray-600 mb-4">{product.brand} {product.model} - {product.capacity}</p>

            <div className="mb-6">
              <span className="text-3xl font-bold text-blue-600">{product.price}</span>
              {product.originalPrice && (
                <span className="text-lg text-gray-500 line-through ml-3">{product.originalPrice}</span>
              )}
            </div>

            {/* Quantity and Add to Cart */}
            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-gray-600 hover:bg-gray-100 cursor-pointer"
                >
                  <i className="ri-subtract-line w-4 h-4 flex items-center justify-center"></i>
                </button>
                <span className="px-4 py-2 border-x border-gray-300">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 text-gray-600 hover:bg-gray-100 cursor-pointer"
                >
                  <i className="ri-add-line w-4 h-4 flex items-center justify-center"></i>
                </button>
              </div>
            </div>

            <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors mb-3 cursor-pointer whitespace-nowrap">
              Add to Cart
            </button>
            <button className="w-full border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white py-3 px-6 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap">
              Buy Now
            </button>
          </div>

          {/* Quick Specs */}
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <h3 className="font-semibold text-gray-800 mb-4">Quick Specifications</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Capacity:</span>
                <span className="font-medium">{product.specs.capacity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Interface:</span>
                <span className="font-medium">{product.specs.interface}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Form Factor:</span>
                <span className="font-medium">{product.specs.formFactor}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Warranty:</span>
                <span className="font-medium">{product.specs.warranty}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Tabs */}
      <div className="mt-12">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            {['description', 'specifications', 'compatibility', 'warranty'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-1 border-b-2 font-medium text-sm cursor-pointer whitespace-nowrap ${
                  activeTab === tab
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </nav>
        </div>

        <div className="py-8">
          {activeTab === 'description' && (
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <h3 className="text-xl font-semibold mb-4">Product Description</h3>
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
              
              {product.alternatePartNumbers.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-semibold mb-2">Alternate Part Numbers:</h4>
                  <div className="flex flex-wrap gap-2">
                    {product.alternatePartNumbers.map((partNumber, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                        {partNumber}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'specifications' && (
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <h3 className="text-xl font-semibold mb-6">Detailed Specifications</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600 font-medium">
                      {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}:
                    </span>
                    <span className="text-gray-800">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'compatibility' && (
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <h3 className="text-xl font-semibold mb-6">System Compatibility</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {product.compatibility.map((item, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                    <i className="ri-check-line text-green-600 w-5 h-5 flex items-center justify-center"></i>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'warranty' && (
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <h3 className="text-xl font-semibold mb-4">Warranty Information</h3>
              <p className="text-gray-700 leading-relaxed">{product.warranty}</p>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-gray-800 mb-8">Related Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedProducts.map((relatedProduct) => (
            <Link key={relatedProduct.id} href={`/product/${relatedProduct.id}`}>
              <div className="bg-white rounded-xl shadow-sm border hover:shadow-lg transition-shadow cursor-pointer">
                <img
                  src={relatedProduct.image}
                  alt={relatedProduct.name}
                  className="w-full h-48 object-cover object-center rounded-t-xl"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 mb-2">{relatedProduct.name}</h3>
                  <span className="text-lg font-bold text-blue-600">{relatedProduct.price}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
