/**
 * Detection Mock Data - Stores historical wasp detection logs with IoT sensor readings
 */

export type Detection = {
  id: string;
  cameraId: string;
  cameraName: string;
  species: 'Vespa velutina' | 'Vespa crabro' | 'Vespula vulgaris' | 'Apis mellifera';
  commonName: string; // Changed from vietnameseName to commonName
  confidence: number; // Percentage
  timestamp: string; // ISO DateTime
  temperature: number; // IoT sensor °C
  humidity: number; // IoT sensor %
  severity: 'critical' | 'warning' | 'info';
  image: string;
  thumbnail: string;
  actionTaken: string;
  description: string;
  solution: string;
};

export const mockDetections: Detection[] = [
  {
    id: 'det-001',
    cameraId: 'cam-01',
    cameraName: 'Station 01 - Central Apiary Area',
    species: 'Vespa velutina',
    commonName: 'Asian Hornet (Invasive)',
    confidence: 94.8,
    timestamp: '2026-05-30T12:45:00+07:00',
    temperature: 32.4,
    humidity: 72.5,
    severity: 'critical',
    image: 'https://images.unsplash.com/photo-1618335829737-2228915674e0?auto=format&fit=crop&w=800&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1618335829737-2228915674e0?auto=format&fit=crop&w=150&q=80',
    actionTaken: 'Ultrasonic Deterrent Activated & Emergency SMS Sent',
    description: 'Detected an invasive Asian hornet (Vespa velutina) hovering and hunting honeybees near the hive entrance.',
    solution: 'Inspect hive entrance guards immediately. Keep the 22kHz ultrasonic deterrent active.'
  },
  {
    id: 'det-002',
    cameraId: 'cam-02',
    cameraName: 'Station 02 - Northern Apple Orchard',
    species: 'Vespa crabro',
    commonName: 'European Hornet',
    confidence: 89.2,
    timestamp: '2026-05-30T11:20:15+07:00',
    temperature: 31.2,
    humidity: 75.8,
    severity: 'warning',
    image: 'https://images.unsplash.com/photo-1473625247510-8ceb1760943f?auto=format&fit=crop&w=800&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1473625247510-8ceb1760943f?auto=format&fit=crop&w=150&q=80',
    actionTaken: 'Logged & Warning Light Strobe Activated',
    description: 'Detected a European hornet (Vespa crabro) feeding on ripe fruit in the apple orchard canopy.',
    solution: 'Monitor hornet density. If more than 5 hornet sightings per hour occur, deploy herbal repellents or organic bait traps.'
  },
  {
    id: 'det-003',
    cameraId: 'cam-01',
    cameraName: 'Station 01 - Central Apiary Area',
    species: 'Apis mellifera',
    commonName: 'European Honeybee',
    confidence: 97.5,
    timestamp: '2026-05-30T10:15:30+07:00',
    temperature: 29.8,
    humidity: 78.4,
    severity: 'info',
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=150&q=80',
    actionTaken: 'No threats detected. Normal storage logging.',
    description: 'Normal foraging activity of the honeybee hive. Stable flight density at the entrance.',
    solution: 'No intervention required. Colony is healthy and environmental conditions are optimal.'
  },
  {
    id: 'det-004',
    cameraId: 'cam-03',
    cameraName: 'Station 03 - Southern Fruit Orchard',
    species: 'Vespula vulgaris',
    commonName: 'Common Wasp (Yellowjacket)',
    confidence: 86.4,
    timestamp: '2026-05-30T09:40:00+07:00',
    temperature: 28.5,
    humidity: 81.2,
    severity: 'warning',
    image: 'https://images.unsplash.com/photo-1559812290-7d7d06d4e8c1?auto=format&fit=crop&w=800&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1559812290-7d7d06d4e8c1?auto=format&fit=crop&w=150&q=80',
    actionTaken: 'Medium Frequency Ultrasonic Deterrent Activated',
    description: 'Detected common wasps (Vespula vulgaris) clustering around fallen ripe fruit beneath the trees.',
    solution: 'Clear fallen fruits from the ground to remove the food attractant. Set up honey-water traps 10m away from the perimeter.'
  },
  {
    id: 'det-005',
    cameraId: 'cam-01',
    cameraName: 'Station 01 - Central Apiary Area',
    species: 'Vespa velutina',
    commonName: 'Asian Hornet (Invasive)',
    confidence: 91.2,
    timestamp: '2026-05-29T16:30:22+07:00',
    temperature: 34.2,
    humidity: 64.8,
    severity: 'critical',
    image: 'https://images.unsplash.com/photo-1618335829737-2228915674e0?auto=format&fit=crop&w=800&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1618335829737-2228915674e0?auto=format&fit=crop&w=150&q=80',
    actionTaken: 'Ultrasonic Deterrent Activated & Emergency SMS Sent',
    description: 'Detected an Asian hornet (Vespa velutina) attacking and killing a foraging honeybee worker on a flower.',
    solution: 'High threat warning. Inspect protective wasp traps around the flower beds to reduce local hornet pressure.'
  },
  {
    id: 'det-006',
    cameraId: 'cam-04',
    cameraName: 'Station 04 - Melaleuca Forest Border',
    species: 'Vespa crabro',
    commonName: 'European Hornet',
    confidence: 93.5,
    timestamp: '2026-05-29T14:15:10+07:00',
    temperature: 33.8,
    humidity: 68.2,
    severity: 'warning',
    image: 'https://images.unsplash.com/photo-1473625247510-8ceb1760943f?auto=format&fit=crop&w=800&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1473625247510-8ceb1760943f?auto=format&fit=crop&w=150&q=80',
    actionTaken: 'Logged & Monitored',
    description: 'A European hornet (Vespa crabro) was observed scouting the beehives stationed near the forest border.',
    solution: 'Ensure beehive entrances are narrowed so large hornets cannot enter the hives and destroy the colony.'
  },
  {
    id: 'det-007',
    cameraId: 'cam-01',
    cameraName: 'Station 01 - Central Apiary Area',
    species: 'Vespa velutina',
    commonName: 'Asian Hornet (Invasive)',
    confidence: 95.3,
    timestamp: '2026-05-29T10:05:00+07:00',
    temperature: 30.5,
    humidity: 79.1,
    severity: 'critical',
    image: 'https://images.unsplash.com/photo-1618335829737-2228915674e0?auto=format&fit=crop&w=800&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1618335829737-2228915674e0?auto=format&fit=crop&w=150&q=80',
    actionTaken: 'Ultrasonic Deterrent Activated & Emergency SMS Sent',
    description: 'Detected an Asian hornet (Vespa velutina) stalking and preying on honeybees directly at hive entrance #04.',
    solution: 'Install a 5x5mm galvanized wire mesh screen over the entrance. Spray lemongrass essential oil near the hive base.'
  },
  {
    id: 'det-008',
    cameraId: 'cam-02',
    cameraName: 'Station 02 - Northern Apple Orchard',
    species: 'Apis mellifera',
    commonName: 'European Honeybee',
    confidence: 98.2,
    timestamp: '2026-05-29T08:30:00+07:00',
    temperature: 27.2,
    humidity: 84.5,
    severity: 'info',
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=150&q=80',
    actionTaken: 'No threats detected. Normal storage logging.',
    description: 'Honeybee colony foraging early in the morning. Busy traffic observed.',
    solution: 'Morning temperature is ideal for active honeybee foraging. No action needed.'
  }
];

export const getDetections = async (): Promise<Detection[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockDetections);
    }, 500); // 500ms delay to simulate API loading
  });
};
