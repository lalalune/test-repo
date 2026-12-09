import requests

def fetch_prices(url):
    return requests.get(url, timeout=10).json()

if __name__ == "__main__":
    print(fetch_prices("https://api.example.com/prices"))
