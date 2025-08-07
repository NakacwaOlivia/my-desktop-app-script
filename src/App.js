import { useState } from 'react';

function Installer() {
  const [status, setStatus] = useState("Click install to begin...");
  const handleInstall = async () => {
    setStatus("Installing...");
    const result = await window.electron.invoke('install');
    setStatus(result);
  };

  return (
    <div>
      <button onClick={handleInstall}>🚀 Install Ollama + Docker</button>
      <pre style={{ whiteSpace: 'pre-wrap', background: '#eee', padding: '1rem' }}>{status}</pre>
    </div>
  );
}

export default Installer;
