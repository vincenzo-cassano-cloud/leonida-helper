"use client";

import { useState } from "react";

export default function SettingsWizard() {
  const [platform, setPlatform] = useState("ps5");
  const [screen, setScreen] = useState("tv");
  const [priority, setPriority] = useState("smooth");
  const [room, setRoom] = useState("normal");
  const [result, setResult] = useState(null);

  function advise() {
    const lines = [];
    lines.push(
      platform === "ps5"
        ? "On PS5, first confirm the correct resolution and HDR support for your TV or monitor in the console display settings."
        : "On Xbox, first confirm the correct resolution and refresh support for your TV or monitor in the console display settings."
    );
    lines.push(
      screen === "tv"
        ? "Turn on Game Mode on your TV and switch motion smoothing off to reduce input lag."
        : "Use your monitor's game preset and keep overdrive on a middle setting to avoid ghosting."
    );
    lines.push(
      priority === "smooth"
        ? "You prefer smoothness: if the game offers a performance mode, try that first; driving and aiming will feel easier."
        : priority === "picture"
          ? "You prefer picture quality: if the game offers a quality mode, try it, but check driving smoothness as well."
          : "You want balance: try both modes for ten minutes each and keep the one your eyes prefer."
    );
    lines.push(
      room === "dark"
        ? "In a dark room, lower brightness a little and keep a soft light behind the screen so your eyes tire less."
        : room === "bright"
          ? "In a bright room, raise brightness a little and keep direct sunlight off the screen, or the picture will look washed out."
          : "In normal lighting, set the game's brightness calibration screen carefully instead of skipping it."
    );
    lines.push(
      "Keep subtitles on, adjust camera sensitivity in small steps, and take a break every hour."
    );
    setResult(lines);
  }

  return (
    <div className="tool-panel">
      <div className="field-row">
        <div className="field">
          <label htmlFor="wiz-platform">Platform</label>
          <select id="wiz-platform" value={platform} onChange={(e) => setPlatform(e.target.value)}>
            <option value="ps5">PlayStation 5</option>
            <option value="xbox">Xbox Series X|S</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="wiz-screen">Screen</label>
          <select id="wiz-screen" value={screen} onChange={(e) => setScreen(e.target.value)}>
            <option value="tv">TV</option>
            <option value="monitor">Monitor</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="wiz-priority">Preference</label>
          <select id="wiz-priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="smooth">Smooth gameplay</option>
            <option value="picture">Clean picture</option>
            <option value="balance">Balance</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="wiz-room">Room lighting</label>
          <select id="wiz-room" value={room} onChange={(e) => setRoom(e.target.value)}>
            <option value="dark">Dark</option>
            <option value="normal">Normal</option>
            <option value="bright">Bright</option>
          </select>
        </div>
      </div>
      <button type="button" className="btn btn-primary" onClick={advise}>
        Get Settings Advice
      </button>
      {result && (
        <div className="result-box" aria-live="polite">
          <strong>Your general settings advice</strong>
          <ul>
            {result.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className="muted">
            This is general advice, not an official recommendation or an exact
            performance claim.
          </p>
        </div>
      )}
    </div>
  );
}
