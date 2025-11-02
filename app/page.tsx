'use client';

import { useState } from 'react';
import { Copy, Sparkles, RefreshCw, Download, Video, MessageSquare } from 'lucide-react';

// LTX-2 specific data based on research
const CAMERA_SHOTS = [
  { value: 'extreme_close_up', label: 'Extreme Close-Up (ECU)', desc: 'Very tight shot showing detail' },
  { value: 'close_up', label: 'Close-Up (CU)', desc: 'Head and shoulders, emotional detail' },
  { value: 'medium_close_up', label: 'Medium Close-Up (MCU)', desc: 'Chest up, conversation' },
  { value: 'medium_shot', label: 'Medium Shot (MS)', desc: 'Waist up, action and context' },
  { value: 'medium_wide_shot', label: 'Medium Wide Shot (MWS)', desc: 'Full body with some space' },
  { value: 'wide_shot', label: 'Wide Shot (WS)', desc: 'Full scene establishment' },
  { value: 'extreme_wide_shot', label: 'Extreme Wide Shot (EWS)', desc: 'Landscape, grand scale' },
  { value: 'over_the_shoulder', label: 'Over-the-Shoulder (OTS)', desc: 'Looking from behind subject' },
  { value: 'point_of_view', label: 'Point of View (POV)', desc: "Subject's perspective" },
  { value: 'aerial', label: 'Aerial Shot', desc: 'Bird\'s eye view from above' },
  { value: 'dutch_angle', label: 'Dutch Angle', desc: 'Tilted camera for unease' },
  { value: 'two_shot', label: 'Two Shot', desc: 'Two subjects in frame' },
];

const CAMERA_MOVEMENTS = [
  { value: 'static', label: 'Static', desc: 'No camera movement' },
  { value: 'pan_left', label: 'Pan Left', desc: 'Horizontal rotation left' },
  { value: 'pan_right', label: 'Pan Right', desc: 'Horizontal rotation right' },
  { value: 'tilt_up', label: 'Tilt Up', desc: 'Vertical rotation upward' },
  { value: 'tilt_down', label: 'Tilt Down', desc: 'Vertical rotation downward' },
  { value: 'dolly_in', label: 'Dolly In', desc: 'Move camera forward smoothly' },
  { value: 'dolly_out', label: 'Dolly Out', desc: 'Move camera backward smoothly' },
  { value: 'track_left', label: 'Track Left', desc: 'Lateral movement left' },
  { value: 'track_right', label: 'Track Right', desc: 'Lateral movement right' },
  { value: 'crane_up', label: 'Crane Up', desc: 'Vertical lift upward' },
  { value: 'crane_down', label: 'Crane Down', desc: 'Vertical descent downward' },
  { value: 'zoom_in', label: 'Zoom In', desc: 'Lens zoom toward subject' },
  { value: 'zoom_out', label: 'Zoom Out', desc: 'Lens zoom away from subject' },
  { value: 'handheld', label: 'Handheld', desc: 'Natural, shaky movement' },
  { value: 'steadicam', label: 'Steadicam', desc: 'Smooth following movement' },
  { value: 'orbit', label: 'Orbit', desc: 'Circular movement around subject' },
];

const VISUAL_STYLES = [
  { value: 'cinematic', label: 'Cinematic', desc: 'Film-quality production' },
  { value: 'documentary', label: 'Documentary', desc: 'Realistic, observational' },
  { value: 'noir', label: 'Film Noir', desc: 'High contrast, shadows' },
  { value: 'vintage', label: 'Vintage', desc: 'Retro, aged look' },
  { value: 'modern', label: 'Modern', desc: 'Contemporary aesthetic' },
  { value: 'minimalist', label: 'Minimalist', desc: 'Clean, simple composition' },
  { value: 'surreal', label: 'Surreal', desc: 'Dreamlike, abstract' },
  { value: 'hyperrealistic', label: 'Hyperrealistic', desc: 'Ultra-detailed reality' },
  { value: 'anime', label: 'Anime', desc: 'Japanese animation style' },
  { value: 'cartoon', label: 'Cartoon', desc: 'Animated, stylized' },
  { value: 'sketch', label: 'Sketch', desc: 'Hand-drawn appearance' },
  { value: 'watercolor', label: 'Watercolor', desc: 'Painted, artistic' },
  { value: 'cyberpunk', label: 'Cyberpunk', desc: 'Neon, futuristic dystopia' },
  { value: 'steampunk', label: 'Steampunk', desc: 'Victorian-era futurism' },
  { value: 'vaporwave', label: 'Vaporwave', desc: 'Retro 80s/90s aesthetic' },
];

const LIGHTING_STYLES = [
  { value: 'natural', label: 'Natural Light', desc: 'Sunlight, window light' },
  { value: 'golden_hour', label: 'Golden Hour', desc: 'Warm sunset/sunrise' },
  { value: 'blue_hour', label: 'Blue Hour', desc: 'Cool twilight' },
  { value: 'harsh', label: 'Harsh Light', desc: 'Strong, direct shadows' },
  { value: 'soft', label: 'Soft Light', desc: 'Diffused, gentle' },
  { value: 'dramatic', label: 'Dramatic Lighting', desc: 'High contrast' },
  { value: 'rembrandt', label: 'Rembrandt Lighting', desc: 'Triangle under eye' },
  { value: 'backlight', label: 'Backlight', desc: 'Light from behind' },
  { value: 'silhouette', label: 'Silhouette', desc: 'Subject in shadow' },
  { value: 'neon', label: 'Neon Lighting', desc: 'Colorful artificial' },
  { value: 'candlelight', label: 'Candlelight', desc: 'Warm, flickering' },
  { value: 'moonlight', label: 'Moonlight', desc: 'Cool, subtle night' },
  { value: 'volumetric', label: 'Volumetric', desc: 'God rays, fog beams' },
];

const MOODS = [
  { value: 'mysterious', label: 'Mysterious', color: 'purple' },
  { value: 'dramatic', label: 'Dramatic', color: 'red' },
  { value: 'peaceful', label: 'Peaceful', color: 'blue' },
  { value: 'energetic', label: 'Energetic', color: 'orange' },
  { value: 'melancholic', label: 'Melancholic', color: 'gray' },
  { value: 'uplifting', label: 'Uplifting', color: 'yellow' },
  { value: 'tense', label: 'Tense', color: 'red' },
  { value: 'serene', label: 'Serene', color: 'green' },
  { value: 'chaotic', label: 'Chaotic', color: 'purple' },
  { value: 'romantic', label: 'Romantic', color: 'pink' },
];

const TIME_OF_DAY = [
  'Dawn', 'Morning', 'Noon', 'Afternoon', 'Golden Hour', 'Dusk', 'Night', 'Midnight'
];

const WEATHER_CONDITIONS = [
  'Clear', 'Cloudy', 'Rainy', 'Stormy', 'Foggy', 'Snowy', 'Windy', 'Overcast'
];

const COLOR_PALETTES = [
  { value: 'warm', label: 'Warm Tones', desc: 'Red, orange, yellow' },
  { value: 'cool', label: 'Cool Tones', desc: 'Blue, green, purple' },
  { value: 'monochrome', label: 'Monochrome', desc: 'Black and white' },
  { value: 'pastel', label: 'Pastel', desc: 'Soft, muted colors' },
  { value: 'vibrant', label: 'Vibrant', desc: 'Saturated, bold colors' },
  { value: 'desaturated', label: 'Desaturated', desc: 'Muted, washed out' },
  { value: 'complementary', label: 'Complementary', desc: 'Opposite color wheel' },
];

export default function Home() {
  const [mainPrompt, setMainPrompt] = useState('');
  const [selectedShot, setSelectedShot] = useState('');
  const [selectedMovement, setSelectedMovement] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('');
  const [selectedLighting, setSelectedLighting] = useState('');
  const [selectedMoods, setSelectedMoods] = useState<string[]>([]);
  const [timeOfDay, setTimeOfDay] = useState('');
  const [weather, setWeather] = useState('');
  const [colorPalette, setColorPalette] = useState('');
  const [focalLength, setFocalLength] = useState('50');
  const [aperture, setAperture] = useState('2.8');
  const [fps, setFps] = useState('24');
  const [aspectRatio, setAspectRatio] = useState('16:9');

  // Dialogue settings
  const [enableDialogue, setEnableDialogue] = useState(false);
  const [speaker, setSpeaker] = useState('');
  const [dialogue, setDialogue] = useState('');
  const [voiceType, setVoiceType] = useState('natural');
  const [emotion, setEmotion] = useState('neutral');

  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [copied, setCopied] = useState(false);

  const toggleMood = (mood: string) => {
    setSelectedMoods(prev =>
      prev.includes(mood) ? prev.filter(m => m !== mood) : [...prev, mood]
    );
  };

  const generatePrompt = () => {
    const parts: string[] = [];

    // Main description
    if (mainPrompt) parts.push(mainPrompt);

    // Shot type
    if (selectedShot) {
      const shot = CAMERA_SHOTS.find(s => s.value === selectedShot);
      parts.push(`${shot?.label}`);
    }

    // Camera movement
    if (selectedMovement) {
      const movement = CAMERA_MOVEMENTS.find(m => m.value === selectedMovement);
      parts.push(`camera ${movement?.label.toLowerCase()}`);
    }

    // Visual style
    if (selectedStyle) {
      const style = VISUAL_STYLES.find(s => s.value === selectedStyle);
      parts.push(`${style?.label} style`);
    }

    // Lighting
    if (selectedLighting) {
      const lighting = LIGHTING_STYLES.find(l => l.value === selectedLighting);
      parts.push(`${lighting?.label.toLowerCase()}`);
    }

    // Time and weather
    if (timeOfDay) parts.push(`${timeOfDay.toLowerCase()}`);
    if (weather) parts.push(`${weather.toLowerCase()} weather`);

    // Color palette
    if (colorPalette) {
      const palette = COLOR_PALETTES.find(p => p.value === colorPalette);
      parts.push(`${palette?.label.toLowerCase()}`);
    }

    // Camera settings
    if (focalLength !== '50') parts.push(`${focalLength}mm lens`);
    if (aperture !== '2.8') parts.push(`f/${aperture}`);
    if (fps !== '24') parts.push(`${fps}fps`);

    // Mood
    if (selectedMoods.length > 0) {
      parts.push(`${selectedMoods.join(', ')} mood`);
    }

    // Aspect ratio
    if (aspectRatio !== '16:9') parts.push(`aspect ratio ${aspectRatio}`);

    let finalPrompt = parts.join(', ');

    // Add dialogue if enabled
    if (enableDialogue && dialogue) {
      finalPrompt += `\n\n[DIALOGUE]`;
      if (speaker) finalPrompt += `\nSpeaker: ${speaker}`;
      finalPrompt += `\nLine: "${dialogue}"`;
      finalPrompt += `\nVoice: ${voiceType}, ${emotion}`;
    }

    setGeneratedPrompt(finalPrompt);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadPrompt = () => {
    const blob = new Blob([generatedPrompt], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ltx2-prompt.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const resetAll = () => {
    setMainPrompt('');
    setSelectedShot('');
    setSelectedMovement('');
    setSelectedStyle('');
    setSelectedLighting('');
    setSelectedMoods([]);
    setTimeOfDay('');
    setWeather('');
    setColorPalette('');
    setFocalLength('50');
    setAperture('2.8');
    setFps('24');
    setAspectRatio('16:9');
    setEnableDialogue(false);
    setSpeaker('');
    setDialogue('');
    setVoiceType('natural');
    setEmotion('neutral');
    setGeneratedPrompt('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Video className="w-10 h-10 text-purple-400" />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              LTX-2 Prompt Generator
            </h1>
          </div>
          <p className="text-gray-400 text-lg">Professional AI Video Generation Tool</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Main Controls */}
          <div className="lg:col-span-2 space-y-6">
            {/* Main Prompt */}
            <div className="card">
              <h2 className="text-xl font-bold text-purple-300 mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                Main Description
              </h2>
              <textarea
                value={mainPrompt}
                onChange={(e) => setMainPrompt(e.target.value)}
                placeholder="Describe your scene in detail... (e.g., A mysterious detective walking through a rain-soaked city street at night)"
                className="input-field h-32 resize-none"
              />
            </div>

            {/* Camera Shot */}
            <div className="card">
              <h2 className="text-xl font-bold text-purple-300 mb-4">Camera Shot Type</h2>
              <select
                value={selectedShot}
                onChange={(e) => setSelectedShot(e.target.value)}
                className="select-field"
              >
                <option value="">Select a shot type...</option>
                {CAMERA_SHOTS.map(shot => (
                  <option key={shot.value} value={shot.value}>
                    {shot.label} - {shot.desc}
                  </option>
                ))}
              </select>
            </div>

            {/* Camera Movement */}
            <div className="card">
              <h2 className="text-xl font-bold text-purple-300 mb-4">Camera Movement</h2>
              <select
                value={selectedMovement}
                onChange={(e) => setSelectedMovement(e.target.value)}
                className="select-field"
              >
                <option value="">Select camera movement...</option>
                {CAMERA_MOVEMENTS.map(movement => (
                  <option key={movement.value} value={movement.value}>
                    {movement.label} - {movement.desc}
                  </option>
                ))}
              </select>
            </div>

            {/* Visual Style */}
            <div className="card">
              <h2 className="text-xl font-bold text-purple-300 mb-4">Visual Style</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {VISUAL_STYLES.map(style => (
                  <button
                    key={style.value}
                    onClick={() => setSelectedStyle(style.value)}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      selectedStyle === style.value
                        ? 'bg-purple-600 border-purple-500'
                        : 'bg-gray-800 border-gray-700 hover:border-purple-500/50'
                    }`}
                  >
                    <div className="font-semibold">{style.label}</div>
                    <div className="text-xs text-gray-400">{style.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Lighting */}
            <div className="card">
              <h2 className="text-xl font-bold text-purple-300 mb-4">Lighting Style</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {LIGHTING_STYLES.map(lighting => (
                  <button
                    key={lighting.value}
                    onClick={() => setSelectedLighting(lighting.value)}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      selectedLighting === lighting.value
                        ? 'bg-purple-600 border-purple-500'
                        : 'bg-gray-800 border-gray-700 hover:border-purple-500/50'
                    }`}
                  >
                    <div className="font-semibold">{lighting.label}</div>
                    <div className="text-xs text-gray-400">{lighting.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Mood */}
            <div className="card">
              <h2 className="text-xl font-bold text-purple-300 mb-4">Mood (Multi-select)</h2>
              <div className="flex flex-wrap gap-2">
                {MOODS.map(mood => (
                  <button
                    key={mood.value}
                    onClick={() => toggleMood(mood.value)}
                    className={`tag ${selectedMoods.includes(mood.value) ? 'active' : ''}`}
                  >
                    {mood.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Dialogue Section */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-purple-300 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  AI Dialogue (Optional)
                </h2>
                <button
                  onClick={() => setEnableDialogue(!enableDialogue)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    enableDialogue ? 'bg-purple-600' : 'bg-gray-700'
                  }`}
                >
                  {enableDialogue ? 'Enabled' : 'Disabled'}
                </button>
              </div>

              {enableDialogue && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Speaker Name</label>
                    <input
                      type="text"
                      value={speaker}
                      onChange={(e) => setSpeaker(e.target.value)}
                      placeholder="Character or narrator name"
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Dialogue Text</label>
                    <textarea
                      value={dialogue}
                      onChange={(e) => setDialogue(e.target.value)}
                      placeholder="What should be spoken in this scene?"
                      className="input-field h-24 resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Voice Type</label>
                      <select
                        value={voiceType}
                        onChange={(e) => setVoiceType(e.target.value)}
                        className="select-field"
                      >
                        <option value="natural">Natural</option>
                        <option value="deep">Deep</option>
                        <option value="high">High</option>
                        <option value="raspy">Raspy</option>
                        <option value="smooth">Smooth</option>
                        <option value="robotic">Robotic</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Emotion</label>
                      <select
                        value={emotion}
                        onChange={(e) => setEmotion(e.target.value)}
                        className="select-field"
                      >
                        <option value="neutral">Neutral</option>
                        <option value="happy">Happy</option>
                        <option value="sad">Sad</option>
                        <option value="angry">Angry</option>
                        <option value="excited">Excited</option>
                        <option value="fearful">Fearful</option>
                        <option value="calm">Calm</option>
                        <option value="dramatic">Dramatic</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Advanced Settings */}
          <div className="space-y-6">
            {/* Time & Weather */}
            <div className="card">
              <h2 className="text-xl font-bold text-purple-300 mb-4">Time & Weather</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Time of Day</label>
                  <select
                    value={timeOfDay}
                    onChange={(e) => setTimeOfDay(e.target.value)}
                    className="select-field"
                  >
                    <option value="">Select time...</option>
                    {TIME_OF_DAY.map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Weather</label>
                  <select
                    value={weather}
                    onChange={(e) => setWeather(e.target.value)}
                    className="select-field"
                  >
                    <option value="">Select weather...</option>
                    {WEATHER_CONDITIONS.map(condition => (
                      <option key={condition} value={condition}>{condition}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Color Palette */}
            <div className="card">
              <h2 className="text-xl font-bold text-purple-300 mb-4">Color Palette</h2>
              <select
                value={colorPalette}
                onChange={(e) => setColorPalette(e.target.value)}
                className="select-field"
              >
                <option value="">Select palette...</option>
                {COLOR_PALETTES.map(palette => (
                  <option key={palette.value} value={palette.value}>
                    {palette.label} - {palette.desc}
                  </option>
                ))}
              </select>
            </div>

            {/* Camera Settings */}
            <div className="card">
              <h2 className="text-xl font-bold text-purple-300 mb-4">Camera Settings</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">
                    Focal Length: {focalLength}mm
                  </label>
                  <input
                    type="range"
                    min="14"
                    max="200"
                    value={focalLength}
                    onChange={(e) => setFocalLength(e.target.value)}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>14mm</span>
                    <span>50mm</span>
                    <span>200mm</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">
                    Aperture: f/{aperture}
                  </label>
                  <input
                    type="range"
                    min="1.4"
                    max="22"
                    step="0.1"
                    value={aperture}
                    onChange={(e) => setAperture(e.target.value)}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>f/1.4</span>
                    <span>f/8</span>
                    <span>f/22</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Frame Rate</label>
                  <select
                    value={fps}
                    onChange={(e) => setFps(e.target.value)}
                    className="select-field"
                  >
                    <option value="24">24 fps (Cinematic)</option>
                    <option value="30">30 fps (Standard)</option>
                    <option value="60">60 fps (Smooth)</option>
                    <option value="120">120 fps (Slow Motion)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Aspect Ratio</label>
                  <select
                    value={aspectRatio}
                    onChange={(e) => setAspectRatio(e.target.value)}
                    className="select-field"
                  >
                    <option value="16:9">16:9 (Widescreen)</option>
                    <option value="9:16">9:16 (Vertical)</option>
                    <option value="1:1">1:1 (Square)</option>
                    <option value="21:9">21:9 (Ultrawide)</option>
                    <option value="4:3">4:3 (Classic)</option>
                    <option value="2.39:1">2.39:1 (Anamorphic)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="card space-y-3">
              <button
                onClick={generatePrompt}
                className="w-full btn-primary"
              >
                <Sparkles className="w-5 h-5 inline mr-2" />
                Generate Prompt
              </button>

              <button
                onClick={resetAll}
                className="w-full btn-secondary"
              >
                <RefreshCw className="w-4 h-4 inline mr-2" />
                Reset All
              </button>
            </div>

            {/* Generated Output */}
            {generatedPrompt && (
              <div className="card">
                <h2 className="text-xl font-bold text-purple-300 mb-4">Generated Prompt</h2>
                <div className="bg-gray-800 rounded-lg p-4 mb-3 border border-gray-700">
                  <pre className="text-sm whitespace-pre-wrap break-words text-gray-200">
                    {generatedPrompt}
                  </pre>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={copyToClipboard}
                    className="flex-1 btn-secondary"
                  >
                    <Copy className="w-4 h-4 inline mr-2" />
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                  <button
                    onClick={downloadPrompt}
                    className="flex-1 btn-secondary"
                  >
                    <Download className="w-4 h-4 inline mr-2" />
                    Download
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>Professional LTX-2 AI Video Prompt Generator • v1.0</p>
          <p className="mt-2">Comprehensive controls for cinematic AI video generation</p>
        </div>
      </div>
    </div>
  );
}
