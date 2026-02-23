import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Clock, Search, Info, X, Camera, Compass as CompassIcon } from 'lucide-react';
import { Star, Constellation, DeepSkyObject } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface Location {
  name: string;
  lat: number;
  lng: number;
}

const PRESET_LOCATIONS: Location[] = [
  { name: 'São Paulo, BR', lat: -23.5505, lng: -46.6333 },
  { name: 'Rio de Janeiro, BR', lat: -22.9068, lng: -43.1729 },
  { name: 'Brasília, BR', lat: -15.7801, lng: -47.9292 },
  { name: 'Nova York, US', lat: 40.7128, lng: -74.0060 },
  { name: 'Londres, UK', lat: 51.5074, lng: -0.1278 },
  { name: 'Paris, FR', lat: 48.8566, lng: 2.3522 },
  { name: 'Tóquio, JP', lat: 35.6762, lng: 139.6503 },
  { name: 'Sydney, AU', lat: -33.8688, lng: 151.2093 },
  { name: 'Cairo, EG', lat: 30.0444, lng: 31.2357 },
  { name: 'Moscou, RU', lat: 55.7558, lng: 37.6173 },
  { name: 'Berlim, DE', lat: 52.5200, lng: 13.4050 },
  { name: 'Pequim, CN', lat: 39.9042, lng: 116.4074 },
  { name: 'Mumbai, IN', lat: 19.0760, lng: 72.8777 },
  { name: 'Cidade do México, MX', lat: 19.4326, lng: -99.1332 },
  { name: 'Buenos Aires, AR', lat: -34.6037, lng: -58.3816 },
];

const DEEP_SKY_OBJECTS: DeepSkyObject[] = [
  { id: 'm31', name: 'Galáxia de Andrômeda', type: 'Galáxia', ra: 10.68, dec: 41.27, description: 'A galáxia espiral mais próxima da Via Láctea.' },
  { id: 'm42', name: 'Nebulosa de Órion', type: 'Nebulosa', ra: 83.82, dec: -5.39, description: 'Uma das nebulosas mais brilhantes, visível a olho nu.' },
  { id: 'sag-a', name: 'Sagittarius A*', type: 'Buraco Negro', ra: 266.42, dec: -29.01, description: 'O buraco negro supermassivo no centro da nossa galáxia.' },
];

const CONSTELLATIONS: Constellation[] = [
  { id: 'crux', name: 'Cruzeiro do Sul', stars: [0, 1, 2, 3, 4] },
  { id: 'orion', name: 'Órion', stars: [10, 11, 12, 13, 14, 15, 16] },
  { id: 'scorpius', name: 'Escorpião', stars: [20, 21, 22, 23, 24, 25, 26, 27] },
  { id: 'ursa_major', name: 'Ursa Maior', stars: [30, 31, 32, 33, 34, 35, 36] },
  { id: 'cassiopeia', name: 'Cassiopeia', stars: [40, 41, 42, 43, 44] },
];

export const SkyMap: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [stars, setStars] = useState<Star[]>([]);
  const [location, setLocation] = useState<Location>(PRESET_LOCATIONS[0]);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showLocationPicker, setShowLocationPicker] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedObject, setSelectedObject] = useState<any>(null);

  const filteredLocations = PRESET_LOCATIONS.filter(loc => 
    loc.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const [isARMode, setIsARMode] = useState(false);
  const [isGyroActive, setIsGyroActive] = useState(false);
  const [gyroOffset, setGyroOffset] = useState({ x: 0, y: 0 });

  // Simulate gyro motion
  useEffect(() => {
    if (!isGyroActive) {
      setGyroOffset({ x: 0, y: 0 });
      return;
    }
    let angle = 0;
    const interval = setInterval(() => {
      angle += 0.05;
      setGyroOffset({
        x: Math.sin(angle) * 20,
        y: Math.cos(angle * 0.7) * 15
      });
    }, 50);
    return () => clearInterval(interval);
  }, [isGyroActive]);

  // Generate stars once
  useEffect(() => {
    const newStars: Star[] = Array.from({ length: 2000 }, (_, i) => ({
      id: i,
      ra: Math.random() * 360,
      dec: (Math.random() * 180) - 90,
      mag: Math.random() * 6,
      color: ['#ffffff', '#fff4ea', '#f8f7ff', '#fff5f5', '#eef2ff'][Math.floor(Math.random() * 5)],
      name: i < 50 ? `Estrela ${i}` : undefined
    }));
    setStars(newStars);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const updateSize = () => {
      if (canvasRef.current?.parentElement) {
        setDimensions({
          width: canvasRef.current.parentElement.clientWidth,
          height: canvasRef.current.parentElement.clientHeight
        });
      }
    };
    const observer = new ResizeObserver(updateSize);
    if (canvasRef.current?.parentElement) observer.observe(canvasRef.current.parentElement);
    updateSize();
    return () => observer.disconnect();
  }, []);

  const getCanvasCoords = (ra: number, dec: number) => {
    const hours = currentTime.getUTCHours() + currentTime.getUTCMinutes() / 60;
    const lst = (hours * 15 + location.lng) % 360;
    
    // Convert RA/Dec to Alt/Az (simplified)
    let ha = (lst - ra) * Math.PI / 180;
    const decRad = dec * Math.PI / 180;
    const latRad = location.lat * Math.PI / 180;

    const sinAlt = Math.sin(latRad) * Math.sin(decRad) + Math.cos(latRad) * Math.cos(decRad) * Math.cos(ha);
    const alt = Math.asin(sinAlt);
    
    const cosAz = (Math.sin(decRad) - Math.sin(latRad) * sinAlt) / (Math.cos(latRad) * Math.cos(alt));
    let az = Math.acos(Math.max(-1, Math.min(1, cosAz)));
    if (Math.sin(ha) > 0) az = 2 * Math.PI - az;

    // Stereographic projection for a circular view
    // r = 2 * tan( (90-alt)/2 )
    const r = (Math.PI / 2 - alt) / (Math.PI / 2); // Normalized radius
    const centerX = dimensions.width / 2;
    const centerY = dimensions.height / 2;
    const maxR = Math.min(dimensions.width, dimensions.height) * 0.45;

    const x = centerX + Math.sin(az) * r * maxR;
    const y = centerY - Math.cos(az) * r * maxR;

    return { x, y, alt: alt * 180 / Math.PI };
  };

  useEffect(() => {
    if (!canvasRef.current || stars.length === 0) return;
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    const { width, height } = dimensions;
    ctx.clearRect(0, 0, width, height);

    const centerX = width / 2;
    const centerY = height / 2;
    const maxR = Math.min(width, height) * 0.45;
    const isNightVision = canvasRef.current?.closest('.night-vision');

    // Draw Atmosphere/Horizon Glow
    const gradient = ctx.createRadialGradient(centerX, centerY, maxR * 0.8, centerX, centerY, maxR);
    gradient.addColorStop(0, 'transparent');
    gradient.addColorStop(1, isNightVision ? 'rgba(50, 0, 0, 0.3)' : 'rgba(10, 20, 40, 0.5)');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(centerX, centerY, maxR, 0, Math.PI * 2);
    ctx.fill();

    // Draw Horizon Circle
    ctx.strokeStyle = isNightVision ? 'rgba(255, 0, 0, 0.3)' : 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(centerX, centerY, maxR, 0, Math.PI * 2);
    ctx.stroke();

    // Cardinal Points
    const cardinals = [
      { label: 'N', angle: 0 },
      { label: 'E', angle: Math.PI / 2 },
      { label: 'S', angle: Math.PI },
      { label: 'W', angle: 3 * Math.PI / 2 }
    ];
    ctx.fillStyle = isNightVision ? '#ff0000' : '#ffffff';
    ctx.font = 'bold 14px Space Grotesk';
    ctx.textAlign = 'center';
    cardinals.forEach(c => {
      const x = centerX + Math.sin(c.angle) * (maxR + 20);
      const y = centerY - Math.cos(c.angle) * (maxR + 20) + 5;
      ctx.fillText(c.label, x, y);
    });

    const offsetX = gyroOffset.x;
    const offsetY = gyroOffset.y;

    // Draw Constellations
    ctx.strokeStyle = isNightVision ? 'rgba(255, 0, 0, 0.2)' : 'rgba(100, 150, 255, 0.2)';
    ctx.lineWidth = 1.5;
    CONSTELLATIONS.forEach(constell => {
      ctx.beginPath();
      let first = true;
      constell.stars.forEach((starId) => {
        const star = stars[starId];
        if (!star) return;
        const coords = getCanvasCoords(star.ra, star.dec);
        if (coords.alt < 0) return;
        const x = coords.x + offsetX;
        const y = coords.y + offsetY;
        if (first) { ctx.moveTo(x, y); first = false; }
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
    });

    // Draw Stars with Glow
    stars.forEach(star => {
      const coords = getCanvasCoords(star.ra, star.dec);
      if (coords.alt < -5) return; // Below horizon

      const x = coords.x + offsetX;
      const y = coords.y + offsetY;
      
      const size = Math.max(0.5, 3 - (star.mag / 2));
      const opacity = Math.max(0.1, (1 - (star.mag / 6)));
      const starColor = isNightVision ? '#ff0000' : star.color;

      // Star Glow
      if (star.mag < 2) {
        ctx.beginPath();
        const glow = ctx.createRadialGradient(x, y, 0, x, y, size * 4);
        glow.addColorStop(0, isNightVision ? 'rgba(255, 0, 0, 0.2)' : 'rgba(255, 255, 255, 0.1)');
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.arc(x, y, size * 4, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fillStyle = starColor;
      ctx.globalAlpha = opacity;
      ctx.fill();
    });

    // Draw DSOs
    DEEP_SKY_OBJECTS.forEach(dso => {
      const coords = getCanvasCoords(dso.ra, dso.dec);
      const x = (coords.x + offsetX) % width;
      const y = coords.y + offsetY;
      ctx.globalAlpha = 1;
      ctx.strokeStyle = isNightVision ? '#ff0000' : '#7c3aed';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.stroke();
      if (dso.type === 'Buraco Negro') {
        ctx.fillStyle = 'black';
        ctx.fill();
      }
    });

  }, [stars, dimensions, location, currentTime]);

  const handleCanvasClick = (e: React.MouseEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // Check DSOs first
    for (const dso of DEEP_SKY_OBJECTS) {
      const { x, y } = getCanvasCoords(dso.ra, dso.dec);
      const dist = Math.sqrt((x - clickX) ** 2 + (y - clickY) ** 2);
      if (dist < 15) {
        setSelectedObject(dso);
        return;
      }
    }

    // Check Stars
    for (const star of stars) {
      if (!star.name) continue;
      const { x, y } = getCanvasCoords(star.ra, star.dec);
      const dist = Math.sqrt((x - clickX) ** 2 + (y - clickY) ** 2);
      if (dist < 10) {
        setSelectedObject({ ...star, type: 'Estrela' });
        return;
      }
    }
    setSelectedObject(null);
  };

  return (
    <div className={`relative w-full h-full bg-black overflow-hidden rounded-3xl border border-white/10 ${isARMode ? 'brightness-150' : ''}`}>
      {isARMode && (
        <div className="absolute inset-0 bg-nebula-violet/10 pointer-events-none z-10 animate-pulse" />
      )}
      
      <canvas 
        ref={canvasRef} 
        width={dimensions.width} 
        height={dimensions.height}
        onClick={handleCanvasClick}
        className="cursor-crosshair"
      />
      
      <div className="absolute top-4 left-4 flex flex-col gap-2 z-20">
        <div 
            className="glass-panel p-3 cursor-pointer hover:bg-white/10 transition-colors pointer-events-auto"
            onClick={() => setShowLocationPicker(!showLocationPicker)}
        >
            <div className="flex items-center gap-2">
                <MapPin size={14} className="text-nebula-violet" />
                <h3 className="text-sm font-display font-bold">{location.name}</h3>
            </div>
            <div className="flex items-center gap-2 mt-1">
                <Clock size={12} className="text-star-white/40" />
                <p className="text-[10px] text-star-white/60">
                    {currentTime.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                </p>
            </div>
        </div>

        {showLocationPicker && (
            <div className="glass-panel p-2 flex flex-col gap-1 w-64 pointer-events-auto animate-in fade-in slide-in-from-top-2 max-h-80 overflow-y-auto">
                <div className="sticky top-0 bg-space-black/90 backdrop-blur-sm z-10 pb-2 border-b border-white/10 mb-1">
                    <div className="relative">
                        <input 
                            type="text" 
                            placeholder="Buscar cidade..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-nebula-violet"
                        />
                        <Search size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-star-white/40" />
                    </div>
                </div>
                {filteredLocations.map(loc => (
                    <button 
                        key={loc.name}
                        onClick={() => { setLocation(loc); setShowLocationPicker(false); setSearchQuery(''); }}
                        className={`text-left px-3 py-2 rounded-lg text-xs transition-colors ${location.name === loc.name ? 'bg-nebula-violet text-white' : 'hover:bg-white/5 text-star-white/70'}`}
                    >
                        {loc.name}
                    </button>
                ))}
                {filteredLocations.length === 0 && (
                    <div className="p-4 text-center text-[10px] text-star-white/40 italic">
                        Cidade não encontrada. Tente buscar por capitais mundiais.
                    </div>
                )}
            </div>
        )}
      </div>

      <AnimatePresence>
        {selectedObject && (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="absolute bottom-4 left-4 right-4 md:right-auto md:w-80 glass-panel p-6 z-30 space-y-4"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-nebula-violet">{selectedObject.type}</span>
                <h3 className="text-xl font-display font-bold">{selectedObject.name}</h3>
              </div>
              <button onClick={() => setSelectedObject(null)} className="p-1 hover:bg-white/10 rounded-lg">
                <X size={16} />
              </button>
            </div>
            <p className="text-sm text-star-white/70 leading-relaxed">
              {selectedObject.description || `Uma estrela distante localizada na declinação ${selectedObject.dec.toFixed(2)}.`}
            </p>
            <button className="w-full py-2 bg-nebula-violet/20 border border-nebula-violet/30 rounded-xl text-xs font-bold hover:bg-nebula-violet/30 transition-colors flex items-center justify-center gap-2">
              <Info size={14} /> Ver mais detalhes
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-4 right-4 flex gap-2 z-20">
        <button 
          onClick={() => setIsARMode(!isARMode)}
          className={`glass-panel px-4 py-2 text-xs transition-all flex items-center gap-2 ${isARMode ? 'bg-nebula-violet text-white' : 'hover:bg-white/10'}`}
        >
          <Camera size={14} /> AR
        </button>
        <button 
          onClick={() => setIsGyroActive(!isGyroActive)}
          className={`glass-panel px-4 py-2 text-xs transition-all flex items-center gap-2 ${isGyroActive ? 'bg-nebula-violet text-white' : 'hover:bg-white/10'}`}
        >
          <CompassIcon size={14} /> Giroscópio
        </button>
      </div>
    </div>
  );
};
