import React from 'react';
import './christmas.css';
import ChristmasLights from './ChristmasLights';
import SnowfallCanvas from './SnowfallCanvas';
import SantaSleigh from './SantaSleigh';
import ChristmasOrnaments from './ChristmasOrnaments';
import ChristmasAudioToggle from './ChristmasAudioToggle';

const ChristmasLayer = () => {
  return (
    <>
      <ChristmasLights />
      <SnowfallCanvas />
      <SantaSleigh />
      <ChristmasOrnaments />
      <ChristmasAudioToggle />
    </>
  );
};

export default ChristmasLayer;
