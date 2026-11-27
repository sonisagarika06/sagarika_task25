import aeroRunnerImg from '../assets/shoes/aero-runner.svg'
import courtHighTopImg from '../assets/shoes/court-hightop.svg'
import trailBlazeImg from '../assets/shoes/trail-blaze.svg'
import urbanClassicImg from '../assets/shoes/urban-classic.svg'
import suedeLoaferImg from '../assets/shoes/suede-loafer.svg'
import velocityPulseImg from '../assets/shoes/velocity-pulse.svg'

export const SHOES = [
  {
    id: 'aero-runner',
    name: 'AeroStride Runner',
    category: 'Running',
    price: 119.99,
    image: aeroRunnerImg,
    description: 'Lightweight mesh trainer built for responsive daily miles.',
  },
  {
    id: 'court-hightop',
    name: 'Apex Court High-Top',
    category: 'Basketball',
    price: 149.99,
    image: courtHighTopImg,
    description: 'Supportive ankle collar with high-traction court outsole.',
  },
  {
    id: 'trail-blaze',
    name: 'TerraGrip Trail Pro',
    category: 'Outdoor',
    price: 134.5,
    image: trailBlazeImg,
    description: 'Rugged lugged sole engineered for wet and rocky trails.',
  },
  {
    id: 'urban-classic',
    name: 'Urban Classic Low',
    category: 'Lifestyle',
    price: 89.99,
    image: urbanClassicImg,
    description: 'Minimalist everyday sneaker with cushioned foam insole.',
  },
  {
    id: 'suede-loafer',
    name: 'Heritage Suede Loafer',
    category: 'Casual',
    price: 109.0,
    image: suedeLoaferImg,
    description: 'Soft brushed suede slip-on crafted for smart-casual comfort.',
  },
  {
    id: 'velocity-pulse',
    name: 'Velocity Pulse Knit',
    category: 'Training',
    price: 124.99,
    image: velocityPulseImg,
    description: 'Breathable knit upper paired with energy-return heel cushioning.',
  },
]
