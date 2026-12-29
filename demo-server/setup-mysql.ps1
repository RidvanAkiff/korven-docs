param(
  [string]$RootUser = "root",
  [string]$MySqlHost = "127.0.0.1",
  [int]$MySqlPort = 3306
)

$ErrorActionPreference = "Stop"

$MySqlExe = "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe"
if (-not (Test-Path $MySqlExe)) {
  Write-Error "MySQL 8.0 istemcisi bulunamadi: $MySqlExe"
  exit 1
}

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$SchemaPath = Join-Path $ScriptDir "schema.sql"
$EnvPath = Join-Path $ScriptDir ".env"

if (-not (Test-Path $SchemaPath)) {
  Write-Error "schema.sql bulunamadi: $SchemaPath"
  exit 1
}

function New-RandomAlnum([int]$Length) {
  $chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789"
  $bytes = New-Object byte[] $Length
  $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
  try {
    $rng.GetBytes($bytes)
  } finally {
    $rng.Dispose()
  }
  $sb = New-Object System.Text.StringBuilder
  for ($i = 0; $i -lt $Length; $i++) {
    [void]$sb.Append($chars[$bytes[$i] % $chars.Length])
  }
  return $sb.ToString()
}

function New-RandomHex([int]$ByteCount) {
  $bytes = New-Object byte[] $ByteCount
  $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
  try {
    $rng.GetBytes($bytes)
  } finally {
    $rng.Dispose()
  }
  return -join ($bytes | ForEach-Object { $_.ToString("x2") })
}

$AppUser = "korven_demo_app"
$AppPassword = New-RandomAlnum -Length 24
$IpHashSalt = New-RandomHex -ByteCount 16
$SchemaSql = Get-Content -Path $SchemaPath -Raw -Encoding UTF8

$UserSql = @"
CREATE USER IF NOT EXISTS '$AppUser'@'127.0.0.1' IDENTIFIED BY '$AppPassword';
ALTER USER '$AppUser'@'127.0.0.1' IDENTIFIED BY '$AppPassword';
GRANT SELECT, INSERT ON korven_demo.* TO '$AppUser'@'127.0.0.1';

CREATE USER IF NOT EXISTS '$AppUser'@'localhost' IDENTIFIED BY '$AppPassword';
ALTER USER '$AppUser'@'localhost' IDENTIFIED BY '$AppPassword';
GRANT SELECT, INSERT ON korven_demo.* TO '$AppUser'@'localhost';

FLUSH PRIVILEGES;
"@

$CombinedSql = $SchemaSql + "`n" + $UserSql
$TempSql = Join-Path ([System.IO.Path]::GetTempPath()) ("korven_demo_setup_" + [guid]::NewGuid().ToString("N") + ".sql")
$Utf8NoBom = New-Object System.Text.UTF8Encoding($false)

try {
  [System.IO.File]::WriteAllText($TempSql, $CombinedSql, $Utf8NoBom)
  $TempSqlForward = $TempSql.Replace("\", "/")

  Write-Host "MySQL kurulumu baslatiliyor ($RootUser@$MySqlHost`:$MySqlPort)..."
  Write-Host "Lutfen asagidaki MySQL istemine '$RootUser' parolanizi girin:"

  & $MySqlExe -h $MySqlHost -P $MySqlPort -u $RootUser -p --default-character-set=utf8mb4 --execute="source $TempSqlForward"
  if ($LASTEXITCODE -ne 0) {
    Write-Error "MySQL kurulumu basarisiz oldu (cikis kodu: $LASTEXITCODE)."
    exit $LASTEXITCODE
  }

  $EnvContent = @(
    "MYSQL_HOST=$MySqlHost",
    "MYSQL_PORT=$MySqlPort",
    "MYSQL_USER=$AppUser",
    "MYSQL_PASSWORD=$AppPassword",
    "MYSQL_DATABASE=korven_demo",
    "PORT=4173",
    "IP_HASH_SALT=$IpHashSalt"
  ) -join "`n"

  [System.IO.File]::WriteAllText($EnvPath, $EnvContent + "`n", $Utf8NoBom)
  Write-Host "Tamamlandi: korven_demo veritabani, demo_requests tablosu ve '$AppUser' kullanicisi olusturuldu."
  Write-Host "Baglanti ayarlari guvenli sekilde demo-server\.env dosyasina yazildi (parola ekrana basilmadi)."
  Write-Host "Sonraki adim: .\demo-server\start-demo-server.ps1"
} finally {
  if (Test-Path $TempSql) {
    Remove-Item -Path $TempSql -Force -ErrorAction SilentlyContinue
  }
}
