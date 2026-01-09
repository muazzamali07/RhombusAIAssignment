import requests

BASE_URL = "https://api.rhombusai.com"

def test_invalid_upload():
    response = requests.post(f"{BASE_URL}/datasets", files={"file": ("bad.txt", "invalid")})
    assert response.status_code in (400, 415)