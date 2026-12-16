/* Browser audio for the Journey Through Play prototype. Audio files are loaded
   only when requested so the full WAV library is not downloaded at startup. */
(() => {
  'use strict';

  const root = 'assets/audio/';
  const files = {
    AMB_EXT_Bed_Junkyard_01: 'ambience/AMB_EXT_Bed_Junkyard_01.wav',
    AMB_EXT_Bed_Neighborhood_01: 'ambience/AMB_EXT_Bed_Neighborhood_01.wav',
    AMB_EXT_Bed_Outro_01: 'ambience/AMB_EXT_Bed_Outro_01.wav',
    AMB_EXT_Bed_Swamp_01: 'ambience/AMB_EXT_Bed_Swamp_01.wav',
    AMB_EXT_Bed_Winter_01: 'ambience/AMB_EXT_Bed_Winter_01.wav',
    AMB_EXT_Bed_Winter_Altitude_01: 'ambience/AMB_EXT_Bed_Winter_Altitude_01.wav',
    AMB_EXT_Bed_Forest_01: 'ambience/AMB_EXT_Bed_Forest_01.wav',
    AMB_EXT_PS_Train_PassBy_01: 'ambience/AMB_EXT_PS_Train_PassBy_01.wav',
    AMB_EXT_PS_Train_PassBy_02: 'ambience/AMB_EXT_PS_Train_PassBy_02.wav',
    AMB_EXT_PS_Train_PassBy_03: 'ambience/AMB_EXT_PS_Train_PassBy_03.wav',
    AMB_EXT_PS_Train_PassBy_04: 'ambience/AMB_EXT_PS_Train_PassBy_04.wav',
    AMB_EXT_PS_Train_PassBy_05: 'ambience/AMB_EXT_PS_Train_PassBy_05.wav',
    AMB_EXT_PS_Train_PassBy_06: 'ambience/AMB_EXT_PS_Train_PassBy_06.wav',
    AMB_INT_Bed_Neighborhood_01: 'ambience/AMB_INT_Bed_Neighborhood_01.wav',
    AMB_INT_Bed_Winter_01: 'ambience/AMB_INT_Bed_Winter_01.wav',
    MUS_Clue_Sting_01: 'music/MUS_Clue_Sting_01.wav',
    MUS_Clue_Sting_02: 'music/MUS_Clue_Sting_02.wav',
    MUS_Clue_Sting_03: 'music/MUS_Clue_Sting_03.wav',
    MUS_Outro_01: 'music/MUS_Outro_01.wav',
    MUS_Travel_01: 'music/MUS_Travel_01.wav',
    MUS_Travel_02: 'music/MUS_Travel_02.wav',
    MUS_Travel_03: 'music/MUS_Travel_03.wav',
    SFX_Achievement_Added_01: 'sfx/SFX_Achievement_Added_01.wav',
    SFX_Achievement_Whoosh_01: 'sfx/SFX_Achievement_Whoosh_01.wav',
    SFX_Behemoth_Stomp_01: 'sfx/SFX_Behemoth_Stomp_01.wav',
    SFX_Behemoth_Stomp_02: 'sfx/SFX_Behemoth_Stomp_02.wav',
    SFX_Behemoth_Stomp_03: 'sfx/SFX_Behemoth_Stomp_03.wav',
    SFX_Behemoth_Stomp_04: 'sfx/SFX_Behemoth_Stomp_04.wav',
    SFX_Behemoth_Stomp_05: 'sfx/SFX_Behemoth_Stomp_05.wav',
    SFX_Behemoth_VOX_Idle_01: 'sfx/SFX_Behemoth_VOX_Idle_01.wav',
    SFX_Behemoth_VOX_Idle_02: 'sfx/SFX_Behemoth_VOX_Idle_02.wav',
    SFX_Behemoth_VOX_Idle_03: 'sfx/SFX_Behemoth_VOX_Idle_03.wav',
    SFX_Behemoth_VOX_Intro_01: 'sfx/SFX_Behemoth_VOX_Intro_01.wav',
    SFX_Birds_Fly_01: 'sfx/SFX_Birds_Fly_01.wav',
    SFX_Button_Click_01: 'sfx/SFX_Button_Click_01.wav',
    SFX_Car_Accelerate_01: 'sfx/SFX_Car_Accelerate_01.wav',
    SFX_Car_Ascend_01: 'sfx/SFX_Car_Ascend_01.wav',
    SFX_Car_Decelerate_01: 'sfx/SFX_Car_Decelerate_01.wav',
    SFX_Car_Drive_Loop_01: 'sfx/SFX_Car_Drive_Loop_01.wav',
    SFX_Car_Idle_Loop_01: 'sfx/SFX_Car_Idle_Loop_01.wav',
    SFX_Car_Start_01: 'sfx/SFX_Car_Start_01.wav',
    SFX_Car_Stop_01: 'sfx/SFX_Car_Stop_01.wav',
    SFX_Character_Dialogue_Close_01: 'sfx/SFX_Character_Dialogue_Close_01.wav',
    SFX_Character_Hover_01: 'sfx/SFX_Character_Hover_01.wav',
    SFX_Character_Select_01: 'sfx/SFX_Character_Select_01.wav',
    SFX_Door_Hover_01: 'sfx/SFX_Door_Hover_01.wav',
    SFX_Door_Select_01: 'sfx/SFX_Door_Select_01.wav',
    SFX_Envelope_Close_01: 'sfx/SFX_Envelope_Close_01.wav',
    SFX_Envelope_Hover_01: 'sfx/SFX_Envelope_Hover_01.wav',
    SFX_Envelope_Select_01: 'sfx/SFX_Envelope_Select_01.wav',
    SFX_Experiment_Hover_01: 'sfx/SFX_Experiment_Hover_01.wav',
    SFX_Experiment_Select_01: 'sfx/SFX_Experiment_Select_01.wav',
    SFX_Experiment_Shuffle_01: 'sfx/SFX_Experiment_Shuffle_01.wav',
    SFX_FieldNotes_Open_01: 'sfx/SFX_FieldNotes_Open_01.wav',
    SFX_FieldNotes_Close_01: 'sfx/SFX_FieldNotes_Close_01.wav',
    SFX_Ingredient_Added_01: 'sfx/SFX_Ingredient_Added_01.wav',
    SFX_Ingredient_Added_02: 'sfx/SFX_Ingredient_Added_02.wav',
    SFX_Ingredient_Added_03: 'sfx/SFX_Ingredient_Added_03.wav',
    SFX_Ingredient_Hover_01: 'sfx/SFX_Ingredient_Hover_01.wav',
    SFX_Ingredient_Select_01: 'sfx/SFX_Ingredient_Select_01.wav',
    SFX_Ingredient_Select_02: 'sfx/SFX_Ingredient_Select_02.wav',
    SFX_Ingredient_Select_03: 'sfx/SFX_Ingredient_Select_03.wav',
    SFX_Keys_Hover_01: 'sfx/SFX_Keys_Hover_01.wav',
    SFX_Keys_Select_01: 'sfx/SFX_Keys_Select_01.wav',
    SFX_Lampost_Flicker_01: 'sfx/SFX_Lampost_Flicker_01.wav',
    SFX_Lampost_Flicker_02: 'sfx/SFX_Lampost_Flicker_02.wav',
    SFX_Lampost_Flicker_03: 'sfx/SFX_Lampost_Flicker_03.wav',
    SFX_Pouch_Close_01: 'sfx/SFX_Pouch_Close_01.wav',
    SFX_Pouch_Achievement_Hover_01: 'sfx/SFX_Pouch_Achievement_Hover_01.wav',
    SFX_Pouch_Achievement_Select_01: 'sfx/SFX_Pouch_Achievement_Select_01.wav',
    SFX_Project_Appear_01: 'sfx/SFX_Project_Appear_01.wav',
    SFX_Signpost_Appear_01: 'sfx/SFX_Signpost_Appear_01.wav',
    SFX_Signpost_Destination_Hover_01: 'sfx/SFX_Signpost_Destination_Hover_01.wav',
    SFX_Signpost_Destination_Select_01: 'sfx/SFX_Signpost_Destination_Select_01.wav',
    SFX_Signpost_Shuffle_01: 'sfx/SFX_Signpost_Shuffle_01.wav',
    SFX_Text_Hover_01: 'sfx/SFX_Text_Hover_01.wav',
    SFX_TravelGuide_Close_01: 'sfx/SFX_TravelGuide_Close_01.wav',
    SFX_TravelGuide_Hover_01: 'sfx/SFX_TravelGuide_Hover_01.wav',
    SFX_TravelGuide_Select_01: 'sfx/SFX_TravelGuide_Select_01.wav',
    SFX_Window_Hover_01: 'sfx/SFX_Window_Hover_01.wav',
    SFX_Window_Select_01: 'sfx/SFX_Window_Select_01.wav'
  };

  let context;
  let master;
  let muted = false;
  let desiredAmbience = 'AMB_EXT_Bed_Winter_01';
  let winterAltitudeEnabled = false;
  let winterTrainEnabled = false;
  let winterTrainFirstPassPending = false;
  let winterTrainTimer = 0;
  let winterTrainScheduleToken = 0;
  let engineState = 'off';
  let decelerationSource = null;
  let decelerationFinalizeTimer = 0;
  let accelerationSource = null;
  let accelerationToken = 0;
  let carStopCueTimer = 0;
  let carStopCueToken = 0;
  let lastDriveRateUpdate = 0;
  const buses = new Map();
  const buffers = new Map();
  const loops = new Map();
  const voices = new Map();
  const loopRequests = new Map();
  const loopBuffers = new WeakMap();
  const winterExteriorBeds = new Set([
    'AMB_EXT_Bed_Winter_01',
    'AMB_EXT_Bed_Winter_Altitude_01'
  ]);
  // Adjust these bounds to tune how often a train passes in the winter exterior.
  const winterTrainTiming = { firstPassDelaySeconds: 3, minIntervalSeconds: 15, maxIntervalSeconds: 50, volume: 1 };

  function ambienceVolume(name) {
    return name === 'AMB_EXT_Bed_Forest_01' ? 0.7 : 1;
  }

  function getContext() {
    if (context) return context;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    context = new AudioContextClass();
    master = context.createGain();
    master.gain.value = muted ? 0 : 1;
    master.connect(context.destination);
    for (const name of ['sfx', 'music', 'ambience']) {
      const bus = context.createGain();
      bus.gain.value = name === 'ambience' ? 1 : name === 'music' ? 1 : 1;
      bus.connect(master);
      buses.set(name, bus);
    }
    return context;
  }

  async function unlock() {
    const ctx = getContext();
    if (!ctx) return;
    if (ctx.state !== 'running') await ctx.resume();
    if (desiredAmbience && !muted && !loops.has('ambience')) {
      startLoop('ambience', desiredAmbience, { bus: 'ambience', volume: ambienceVolume(desiredAmbience), fade: 1.8 });
    }
    if (winterAltitudeEnabled && !muted && !loops.has('winter-altitude')) {
      startLoop('winter-altitude', 'AMB_EXT_Bed_Winter_Altitude_01', { bus: 'ambience', volume: 1, fade: 1.3 });
    }
    syncWinterTrainSchedule();
  }

  function choose(name) {
    if (Array.isArray(name)) return name[Math.floor(Math.random() * name.length)];
    return name;
  }

  async function load(name) {
    const selected = choose(name);
    const path = files[selected];
    if (!path) return null;
    if (!buffers.has(selected)) {
      const request = fetch(new URL(root + path, document.baseURI))
        .then(response => {
          if (!response.ok) throw new Error(`Audio request failed (${response.status}): ${path}`);
          return response.arrayBuffer();
        })
        .then(data => getContext().decodeAudioData(data))
        .catch(error => {
          buffers.delete(selected);
          console.warn('[portfolio audio]', error.message);
          return null;
        });
      buffers.set(selected, request);
    }
    return buffers.get(selected);
  }

  function preload(names) {
    const list = Array.isArray(names) ? names : [names];
    return Promise.all(list.map(name => load(name)));
  }

  function busFor(name) {
    return buses.get(name) || buses.get('sfx');
  }

  function cancelCarStopCue() {
    carStopCueToken += 1;
    if (carStopCueTimer) window.clearTimeout(carStopCueTimer);
    carStopCueTimer = 0;
  }

  // Blend each loop's tail into its head in memory. The delivered car loops
  // have a sharp sample discontinuity at the file boundary, which is heard as
  // a pop every time the browser repeats them.
  function seamlessLoopBuffer(buffer, crossfadeSeconds = 0.05) {
    if (loopBuffers.has(buffer)) return loopBuffers.get(buffer);
    const frames = buffer.length;
    const fadeFrames = Math.min(
      Math.floor(buffer.sampleRate * crossfadeSeconds),
      Math.floor(frames / 4)
    );
    if (fadeFrames < 2) return buffer;

    const loopBuffer = context.createBuffer(
      buffer.numberOfChannels,
      frames - fadeFrames,
      buffer.sampleRate
    );
    for (let channel = 0; channel < buffer.numberOfChannels; channel += 1) {
      const input = buffer.getChannelData(channel);
      const output = loopBuffer.getChannelData(channel);
      const middleLength = frames - fadeFrames * 2;
      output.set(input.subarray(fadeFrames, frames - fadeFrames), 0);
      for (let i = 0; i < fadeFrames; i += 1) {
        const t = i / (fadeFrames - 1);
        const tailGain = Math.cos(t * Math.PI * 0.5);
        const headGain = Math.sin(t * Math.PI * 0.5);
        output[middleLength + i] =
          input[frames - fadeFrames + i] * tailGain + input[i] * headGain;
      }
    }
    loopBuffers.set(buffer, loopBuffer);
    return loopBuffer;
  }

  async function play(name, options = {}) {
    if (muted) return null;
    const ctx = getContext();
    if (!ctx) return null;
    if (ctx.state !== 'running') await ctx.resume();
    const selected = choose(name);
    const buffer = await load(selected);
    if (!buffer || muted) return null;
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    source.buffer = buffer;
    const rate = Math.max(0.01, options.rate ?? 1);
    const volume = options.volume ?? 1;
    const now = ctx.currentTime;
    const duration = buffer.duration / rate;
    const attack = Math.min(options.fadeIn ?? 0.005, duration);
    const release = Math.min(options.fadeOut ?? 0.015, duration * 0.25);
    source.playbackRate.value = rate;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(volume, now + attack);
    gain.gain.setValueAtTime(volume, Math.max(now + attack, now + duration - release));
    gain.gain.linearRampToValueAtTime(0, now + duration);
    source.connect(gain);
    gain.connect(busFor(options.bus || 'sfx'));
    source.start(now);
    voices.set(source, { name: selected, gain, bus: options.bus || 'sfx', volume, startedAt: now, fadeIn: attack });
    source.onended = () => { voices.delete(source); source.disconnect(); gain.disconnect(); };
    return source;
  }

  function fadeVoice(source, seconds = 0.25) {
    const voice = source && voices.get(source);
    if (!voice || !context) return;
    const now = context.currentTime;
    const duration = Math.max(0.01, seconds);
    voice.gain.gain.cancelScheduledValues(now);
    const elapsed = Math.max(0, now - voice.startedAt);
    const currentVolume = voice.fadeIn > 0 && elapsed < voice.fadeIn
      ? voice.volume * elapsed / voice.fadeIn
      : voice.volume;
    voice.gain.gain.setValueAtTime(currentVolume, now);
    voice.gain.gain.linearRampToValueAtTime(0, now + duration);
    try { source.stop(now + duration); } catch {}
  }

  function fadeWinterTrainPassBys(seconds = 0.6) {
    for (const [source, voice] of voices) {
      if (voice.name?.startsWith('AMB_EXT_PS_Train_PassBy_')) fadeVoice(source, seconds);
    }
  }

  function fadeMusic(seconds = 0.25) {
    for (const [source, voice] of voices) {
      if (voice.bus === 'music') fadeVoice(source, seconds);
    }
  }

  function fadeOut(loop, seconds = 0.7) {
    if (!loop) return;
    const ctx = context;
    const now = ctx.currentTime;
    loop.gain.gain.cancelScheduledValues(now);
    const elapsed = now - loop.startedAt;
    const fadeProgress = loop.fadeIn > 0 ? Math.min(1, Math.max(0, elapsed / loop.fadeIn)) : 1;
    loop.gain.gain.setValueAtTime(loop.targetVolume * fadeProgress, now);
    loop.gain.gain.linearRampToValueAtTime(0, now + Math.max(0.01, seconds));
    try { loop.source.stop(now + Math.max(0.01, seconds)); } catch {}
    window.setTimeout(() => {
      try { loop.source.disconnect(); loop.gain.disconnect(); } catch {}
    }, (seconds + 0.1) * 1000);
  }

  function stopLoop(channel, fade = 0.7) {
    loopRequests.set(channel, (loopRequests.get(channel) || 0) + 1);
    const loop = loops.get(channel);
    if (!loop) return;
    loops.delete(channel);
    fadeOut(loop, fade);
  }

  async function startLoop(channel, name, options = {}) {
    // Music cues are authored as one-shots; never repeat a music asset.
    if (options.bus === 'music') return play(name, { ...options, bus: 'music' });
    const selected = choose(name);
    const existing = loops.get(channel);
    if (existing?.name === selected) return;
    const request = (loopRequests.get(channel) || 0) + 1;
    loopRequests.set(channel, request);
    if (existing) {
      loops.delete(channel);
      fadeOut(existing, options.fade ?? 1.1);
    }
    const ctx = getContext();
    if (!ctx) return;
    if (ctx.state !== 'running') await ctx.resume();
    const buffer = await load(selected);
    if (!buffer || loopRequests.get(channel) !== request) return;
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    source.buffer = seamlessLoopBuffer(buffer);
    source.loop = true;
    source.playbackRate.value = options.rate ?? 1;
    const fadeIn = options.fadeIn ?? options.fade ?? 1.1;
    const volume = options.volume ?? 1;
    gain.gain.setValueAtTime(fadeIn > 0 ? 0 : volume, ctx.currentTime);
    if (fadeIn > 0) gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + fadeIn);
    source.connect(gain);
    gain.connect(busFor(options.bus || 'ambience'));
    source.start();
    loops.set(channel, {
      name: selected, source, gain,
      targetVolume: options.volume ?? 1,
      startedAt: ctx.currentTime,
      fadeIn
    });
  }

  function setAmbience(name, fade = 1.4) {
    desiredAmbience = name || null;
    if (!name || !winterExteriorBeds.has(name)) setWinterTrainEnabled(false);
    if (!name || !winterExteriorBeds.has(name)) setWinterAltitude(false, fade);
    if (!name) { stopLoop('ambience', fade); return; }
    if (context?.state === 'running') startLoop('ambience', name, { bus: 'ambience', volume: ambienceVolume(name), fade });
    syncWinterTrainSchedule();
  }

  function syncWinterTrainSchedule() {
    const shouldRun = winterTrainEnabled && !muted && !document.hidden && winterExteriorBeds.has(desiredAmbience);
    if (!shouldRun) {
      winterTrainScheduleToken += 1;
      if (winterTrainTimer) window.clearTimeout(winterTrainTimer);
      winterTrainTimer = 0;
      return;
    }
    if (winterTrainTimer) return;

    const token = winterTrainScheduleToken;
    const { firstPassDelaySeconds, minIntervalSeconds, maxIntervalSeconds } = winterTrainTiming;
    const delaySeconds = winterTrainFirstPassPending
      ? firstPassDelaySeconds
      : minIntervalSeconds + Math.random() * (maxIntervalSeconds - minIntervalSeconds);
    winterTrainTimer = window.setTimeout(() => {
      winterTrainTimer = 0;
      if (token !== winterTrainScheduleToken) return;
      if (!winterTrainEnabled || muted || document.hidden || !winterExteriorBeds.has(desiredAmbience)) return;
      winterTrainFirstPassPending = false;
      const playbackToken = winterTrainScheduleToken;
      play(randomSfx('AMB_EXT_PS_Train_PassBy_', 6), { bus: 'ambience', volume: winterTrainTiming.volume }).then(source => {
        if (source && (playbackToken !== winterTrainScheduleToken || !winterTrainEnabled || !winterExteriorBeds.has(desiredAmbience))) {
          fadeVoice(source, 0.6);
        }
      });
      syncWinterTrainSchedule();
    }, delaySeconds * 1000);
  }

  function setWinterTrainEnabled(enabled) {
    const nextEnabled = Boolean(enabled);
    if (nextEnabled && !winterTrainEnabled) winterTrainFirstPassPending = true;
    if (!nextEnabled) {
      winterTrainFirstPassPending = false;
      fadeWinterTrainPassBys(0.6);
    }
    winterTrainEnabled = nextEnabled;
    if (winterTrainEnabled) preload(randomSfx('AMB_EXT_PS_Train_PassBy_', 6));
    syncWinterTrainSchedule();
  }

  function setWinterAltitude(enabled, fade = 1.3) {
    winterAltitudeEnabled = Boolean(enabled);
    if (winterAltitudeEnabled) {
      if (context?.state === 'running') {
        startLoop('winter-altitude', 'AMB_EXT_Bed_Winter_Altitude_01', { bus: 'ambience', volume: 1, fade });
      }
    } else {
      stopLoop('winter-altitude', fade);
    }
  }

  document.addEventListener('visibilitychange', syncWinterTrainSchedule);

  window.addEventListener('junkyard-lamp-flicker', () => {
    play(randomSfx('SFX_Lampost_Flicker_', 3), {
      volume: 0.4 + Math.random() * 0.6,
      rate: 0.94 + Math.random() * 0.12
    });
  });

  function startCar() {
    cancelCarStopCue();
    if (engineState !== 'off') return;
    engineState = 'idle';
    play('SFX_Car_Start_01', { volume: 1 });
    startLoop('engine-idle', 'SFX_Car_Idle_Loop_01', { bus: 'sfx', volume: 1, fade: 0.8 });
  }

  function departCar() {
    cancelCarStopCue();
    preload(['SFX_Car_Decelerate_01', 'SFX_Car_Stop_01']);
    if (engineState === 'off') {
      engineState = 'idle';
      play('SFX_Car_Start_01', { volume: 1 });
    }
    engineState = 'driving';
    const token = ++accelerationToken;
    play('SFX_Car_Accelerate_01', { volume: 1 }).then(source => {
      if (!source) return;
      if (token !== accelerationToken || engineState !== 'driving') fadeVoice(source, 0.05);
      else accelerationSource = source;
    });
    startLoop('engine-drive', 'SFX_Car_Drive_Loop_01', { bus: 'sfx', volume: 1, fade: 0.8, rate: 0.95 });
    stopLoop('engine-idle', 0.25);
    window.requestAnimationFrame(updateDriveRate);
  }

  function arriveCar({ finalize = false, skipDrive = false, playStopSound = true } = {}) {
    if (skipDrive) {
      accelerationToken += 1;
      if (accelerationSource) fadeVoice(accelerationSource, 0.05);
      accelerationSource = null;
    }
    if (engineState === 'off') {
      if (finalize && decelerationSource) {
        finishDeceleration(decelerationSource, playStopSound);
      }
      return;
    }
    cancelCarStopCue();
    const stopCueToken = carStopCueToken;
    play('SFX_Car_Decelerate_01', { volume: 1 }).then(source => {
      if (!source || stopCueToken !== carStopCueToken) return;
      decelerationSource = source;
      const decelerationDuration = source.buffer.duration / source.playbackRate.value;
      carStopCueTimer = window.setTimeout(() => {
        carStopCueTimer = 0;
        if (playStopSound && stopCueToken === carStopCueToken && engineState === 'off') {
          play('SFX_Car_Stop_01', { volume: 1 });
          decelerationSource = null;
        }
      }, Math.max(0, decelerationDuration - 2.5) * 1000);
      if (finalize) finishDeceleration(source, playStopSound);
    });
    engineState = 'off';
    stopLoop('engine-drive', 0.6);
    stopLoop('engine-idle', 0.2);
  }

  function finishDeceleration(source, playStopSound = true) {
    if (!source || decelerationFinalizeTimer) return;
    cancelCarStopCue();
    decelerationFinalizeTimer = window.setTimeout(() => {
      decelerationFinalizeTimer = 0;
      fadeVoice(source, 0.25);
      if (decelerationSource === source) decelerationSource = null;
      if (playStopSound) play('SFX_Car_Stop_01', { volume: 1 });
    }, 250);
  }

  function stopCar() {
    if (engineState === 'off') return;
    cancelCarStopCue();
    engineState = 'off';
    play('SFX_Car_Stop_01', { volume: 1 });
    stopLoop('engine-idle', 0.25);
    stopLoop('engine-drive', 0.6);
  }

  function setMuted(value) {
    muted = Boolean(value);
    try { localStorage.setItem('journey-audio-muted', String(muted)); } catch {}
    const ctx = context;
    if (ctx && master) {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(muted ? 0 : 1, now + 0.12);
    }
    const button = document.querySelector('#audio-toggle');
    if (button) {
      button.setAttribute('aria-pressed', String(muted));
      button.setAttribute('aria-label', muted ? 'Unmute audio' : 'Mute audio');
      button.textContent = muted ? 'Sound off' : 'Sound on';
    }
    if (!muted && ctx?.state === 'running') {
      if (desiredAmbience && !loops.has('ambience')) startLoop('ambience', desiredAmbience, { bus: 'ambience', volume: ambienceVolume(desiredAmbience), fade: 1.1 });
      if (winterAltitudeEnabled && !loops.has('winter-altitude')) startLoop('winter-altitude', 'AMB_EXT_Bed_Winter_Altitude_01', { bus: 'ambience', volume: 1, fade: 1.3 });
      if (engineState === 'idle' && !loops.has('engine-idle')) startLoop('engine-idle', 'SFX_Car_Idle_Loop_01', { bus: 'sfx', volume: 1, fade: 0.8 });
      if (engineState === 'driving' && !loops.has('engine-drive')) startLoop('engine-drive', 'SFX_Car_Drive_Loop_01', { bus: 'sfx', volume: 1, fade: 0.8, rate: 0.95 });
    }
    syncWinterTrainSchedule();
  }
  function updateDriveRate(timestamp = performance.now()) {
    if (engineState !== 'driving' || !context) return;
    const loop = loops.get('engine-drive');
    if (loop && timestamp - lastDriveRateUpdate >= 100) {
      const speed = window.portfolioScene?.getMotionState?.().speed || 0;
      const rate = 0.9 + 0.16 * Math.max(0, Math.min(1, speed / 22));
      loop.source.playbackRate.setTargetAtTime(rate, context.currentTime, 0.16);
      lastDriveRateUpdate = timestamp;
    }
    window.requestAnimationFrame(updateDriveRate);
  }

  function randomSfx(prefix, count) {
    return Array.from({ length: count }, (_, index) => `${prefix}${String(index + 1).padStart(2, '0')}`);
  }

  const hoverRules = [
    ['.souvenir', 'SFX_Pouch_Achievement_Hover_01'],
    ['#open-letter', 'SFX_Envelope_Hover_01'],
    ['#start-drive', 'SFX_Keys_Hover_01'],
    ['#back-road, .house-approach', 'SFX_TravelGuide_Hover_01'],
    ['.back-to-clouds', 'SFX_TravelGuide_Hover_01'],
    ['.sky-invite, .sky-portfolio, [data-action="restart"]', 'SFX_Text_Hover_01'],
    ['.hotpot-entrance, [data-house-door]', 'SFX_Door_Hover_01'],
    ['[data-ingredient]', 'SFX_Ingredient_Hover_01'],
    ['[data-footprint]', 'SFX_Text_Hover_01'],
    ['[data-house-person]', 'SFX_Character_Hover_01'],
    ['[data-route-choice]', 'SFX_Signpost_Destination_Hover_01'],
    ['#work-view', 'SFX_TravelGuide_Hover_01'],
    ['.yard-object', 'SFX_Experiment_Hover_01']
  ];

  function isVisible(target) {
    if (!target.isConnected || !target.getClientRects().length) return false;
    for (let node = target; node instanceof Element; node = node.parentElement) {
      const style = getComputedStyle(node);
      if (node.hidden || style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) <= 0.01) return false;
    }
    return true;
  }

  function clickSound(target) {
    if (target.closest('#close-guide')) return null;
    if (target.closest('.station-popover.station-dialogue-popup [data-preview-close]')) {
      return null;
    }
    if (target.closest('[data-action="detail-next"]')) return null;
    if (target.closest('#close-detail')) return null;
    if (target.closest('.station-popover-close')) return 'SFX_Button_Click_01';
    const rules = [
      ['#open-letter', 'SFX_Envelope_Select_01'],
      ['#fold-letter', 'SFX_Envelope_Close_01'],
      ['#start-drive', 'SFX_Keys_Select_01'],
      ['.hotpot-entrance, [data-house-door]', 'SFX_Door_Select_01'],
      ['[data-ingredient]', randomSfx('SFX_Ingredient_Select_', 3)],
      ['[data-house-person]', 'SFX_Character_Select_01'],
      ['[data-route-choice]', 'SFX_Signpost_Destination_Select_01'],
      ['[data-action="other-turns"]', 'SFX_Signpost_Shuffle_01'],
      ['#work-view', 'SFX_TravelGuide_Select_01'],
      ['#journey-view, #back-road', 'SFX_TravelGuide_Close_01'],
      ['.yard-object', 'SFX_Experiment_Select_01'],
      ['.yard-lever', 'SFX_Experiment_Shuffle_01'],
    ];
    for (const [selector, sound] of rules) if (target.closest(selector)) return sound;
    if (target.closest('button, a')) return 'SFX_Button_Click_01';
    return null;
  }

  document.addEventListener('click', () => { unlock(); }, true);
  document.addEventListener('pointerover', event => {
    const target = event.target.closest?.(hoverRules.map(rule => rule[0]).join(','));
    if (!target || target === event.relatedTarget?.closest?.(hoverRules.map(rule => rule[0]).join(','))) return;
    if (target.id === 'audio-toggle') return;
    if (target.matches('[data-ingredient]') && (target.disabled || !isVisible(target))) return;
    for (const [selector, sound] of hoverRules) {
      if (target.matches(selector)) { play(sound, { volume: 1 }); return; }
    }
  });
  document.addEventListener('click', event => {
    const target = event.target.closest?.('button, a');
    if (!target || target.id === 'audio-toggle') return;
    if (target.matches('.souvenir')) {
      play('SFX_Pouch_Achievement_Select_01', { volume: 1 });
      return;
    }
    const sound = clickSound(target);
    if (sound) play(sound, { volume: 1 });
  });

  window.addEventListener('behemoth-birds-fly', () => play('SFX_Birds_Fly_01', { volume: 1 }));
  window.addEventListener('sky-car-ascend', () => {
    arriveCar({ playStopSound: false });
    play('SFX_Car_Ascend_01', { volume: 1 });
  });
  window.addEventListener('behemoth-intro', () => play('SFX_Behemoth_VOX_Intro_01', { volume: 1 }));
  window.addEventListener('behemoth-offscreen-stomp', () => play('SFX_Behemoth_Stomp_01', { volume: 1 }));
  window.addEventListener('behemoth-approach-start', () => {
    // Fetch and decode these well before their animation cues fire.
    ['SFX_Birds_Fly_01', 'SFX_Behemoth_VOX_Intro_01', ...randomSfx('SFX_Behemoth_Stomp_', 5)].forEach(load);
  });
  window.addEventListener('behemoth-footfall', event => {
    const variants = randomSfx('SFX_Behemoth_Stomp_', 5);
    // Stomp 01 is reserved for the opening off-screen impact. Continue in
    // order for the visible falls, wrapping only after all five files play.
    const index = ((event.detail?.index ?? 0) + 1) % variants.length;
    play(variants[index], { volume: 1, rate: 0.96 + Math.random() * 0.08 });
  });

  let savedMute = false;
  try { savedMute = localStorage.getItem('journey-audio-muted') === 'true'; } catch {}
  setMuted(savedMute);
  document.querySelector('#audio-toggle')?.addEventListener('click', () => setMuted(!muted));

  window.portfolioAudio = {
    play,
    fadeVoice,
    fadeMusic,
    preload,
    startLoop,
    stopLoop,
    setAmbience,
    setWinterAltitude,
    setWinterTrainEnabled,
    startCar,
    departCar,
    arriveCar,
    stopCar,
    setMuted,
    toggleMute: () => setMuted(!muted),
    getMuted: () => muted,
    randomSfx
  };
})();
