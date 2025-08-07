Write-Host "=== Checking Docker ==="
if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
  Write-Host "Docker not found. Downloading Docker Desktop..."
  $installer = "$env:TEMP\DockerInstaller.exe"
  Invoke-WebRequest -Uri "https://desktop.docker.com/win/main/amd64/Docker%20Desktop%20Installer.exe" -OutFile $installer
  Start-Process $installer -Wait
  Write-Host "Please install Docker Desktop manually, then re-run this app."
  exit 1
}

Write-Host "✅ Docker is installed."

$dockerfilePath = "$(Split-Path -Parent $MyInvocation.MyCommand.Path)\..\docker"

Write-Host "=== Building image 'ollama_server' from: $dockerfilePath ==="
docker build -t ollama_server "$dockerfilePath"

Write-Host "=== Pulling model 'tinyllama:1.1b' ==="
docker run --rm ollama_server ollama pull tinyllama:1.1b

Write-Host "✅ Setup complete!"
