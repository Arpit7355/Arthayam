$base = "http://localhost:8080/api"
$u = "perf-test-" + (Get-Date -Format "HHmmss")
$p = "password"

Write-Host "Signing up user $u..."
try {
    $body = @{
        username = $u
        password = $p
        email = "$u@test.com"
        mobile = "1234567890"
    } | ConvertTo-Json
    
    $res = Invoke-RestMethod "$base/auth/signup" -Method Post -Body $body -ContentType "application/json"
    Write-Host $res
} catch {
    Write-Host "Signup failed: $_"
    exit
}

Write-Host "Logging in..."
try {
    $body = @{
        username = $u
        password = $p
    } | ConvertTo-Json
    
    $login = Invoke-RestMethod "$base/auth/login" -Method Post -Body $body -ContentType "application/json"
    $token = $login.token
    Write-Host "Logged in."
} catch {
    Write-Host "Login failed: $_"
    exit
}

Write-Host "Getting cards..."
try {
    $cards = Invoke-RestMethod "$base/dashboard/cards" -Headers @{Authorization="Bearer $token"}
} catch {
    Write-Host "GetCards failed: $_"
    exit
}

if ($cards.Count -eq 0) {
    Write-Host "No cards found!"
    exit
}

$c = $cards[0] 
# Taking first card
$id = $c.id
$cvv = $c.cvv
$avail = $c.availableAmount
Write-Host "Card ID: $id"
Write-Host "CVV: $cvv"
Write-Host "Available: $avail"

Write-Host "Paying 100..."
try {
    $body = @{
        cardId = $id
        amount = 100
        cvv = $cvv
        description = "Test Pay"
    } | ConvertTo-Json
    
    $resp = Invoke-RestMethod "$base/dashboard/cards/pay" -Method Post -Headers @{Authorization="Bearer $token"} -ContentType "application/json" -Body $body
    Write-Host "Payment Response: $resp"
} catch {
    Write-Host "Payment Failed!"
    if ($_.Exception.Response) {
        $stream = $_.Exception.Response.GetResponseStream()
        $reader = New-Object System.IO.StreamReader($stream)
        $msg = $reader.ReadToEnd()
        Write-Host "Error Body: $msg"
    } else {
        Write-Host $_.Exception.Message
    }
}
