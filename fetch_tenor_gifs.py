import urllib.request
import json
import os
import ssl
import urllib.parse

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

# Public Tenor API Key
TENOR_API_KEY = "LIVDSRZULELA"

def fetch_tenor_gifs(query, limit=15):
    try:
        url = f"https://api.tenor.com/v1/search?q={urllib.parse.quote(query)}&key={TENOR_API_KEY}&limit={limit}"
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        response = urllib.request.urlopen(req, context=ctx).read().decode('utf-8')
        data = json.loads(response)
        
        if 'results' in data:
            return data['results']
    except Exception as e:
        print(f"Tenor API failed: {e}")
    return []

def main():
    queries = {
        "success": ["success", "winning", "celebration meme", "yes meme", "epic win"],
        "failure": ["fail", "disappointed", "facepalm meme", "crying meme", "epic fail"]
    }
    
    downloaded = {"success": [], "failure": []}
    
    for category, q_list in queries.items():
        count = 10
        for q in q_list:
            gifs = fetch_tenor_gifs(q, limit=10)
            for gif in gifs:
                try:
                    # Get the direct gif url
                    url = gif['media'][0]['gif']['url']
                    
                    filename = f"tenor_{category}_{count}.gif"
                    print(f"Downloading {filename} from {url[:50]}...")
                    
                    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
                    img_data = urllib.request.urlopen(req, context=ctx, timeout=10).read()
                    
                    with open(filename, 'wb') as f:
                        f.write(img_data)
                        
                    downloaded[category].append(filename)
                    count += 1
                    
                    if count >= 30: # limit to 20 extra per category
                        break
                except Exception as e:
                    print(f"Failed to download: {e}")
            if count >= 30:
                break
                
    print("\nSUCCESS_NEW =", json.dumps(downloaded["success"]))
    print("FAILURE_NEW =", json.dumps(downloaded["failure"]))

if __name__ == "__main__":
    main()
