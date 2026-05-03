import urllib.request
import json
import os
import ssl

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

# Try common Giphy API keys
keys = ["dc6zaTOxFJmzC", "vBTheiY1U9K79q2TIDx4HkR7B4QJ15jM"]

def fetch_gifs(query, category, offset=0):
    for key in keys:
        try:
            url = f"https://api.giphy.com/v1/gifs/search?api_key={key}&q={urllib.parse.quote(query)}&limit=15&offset={offset}&rating=pg-13"
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
            response = urllib.request.urlopen(req, context=ctx).read().decode('utf-8')
            data = json.loads(response)
            
            if 'data' in data:
                return data['data']
        except Exception as e:
            print(f"Key {key} failed: {e}")
            continue
    return []

import urllib.parse

def main():
    queries = {
        "success": ["success", "winning", "celebration", "yes", "achievement"],
        "failure": ["fail", "disappointed", "facepalm", "crying", "sad", "error"]
    }
    
    downloaded = {"success": [], "failure": []}
    
    for category, q_list in queries.items():
        count = 10
        for q in q_list:
            gifs = fetch_gifs(q, category)
            for gif in gifs:
                try:
                    # Get the direct mp4 or gif url
                    url = gif['images']['downsized_medium']['url']
                    
                    filename = f"{category}_{count}.gif"
                    print(f"Downloading {filename} from {url}")
                    
                    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
                    img_data = urllib.request.urlopen(req, context=ctx, timeout=10).read()
                    
                    with open(filename, 'wb') as f:
                        f.write(img_data)
                        
                    downloaded[category].append(filename)
                    count += 1
                    
                    if count >= 30: # 20 per category
                        break
                except Exception as e:
                    print(f"Failed to download: {e}")
            if count >= 30:
                break
                
    print("\nSUCCESS LIST:", json.dumps(downloaded["success"]))
    print("FAILURE LIST:", json.dumps(downloaded["failure"]))

if __name__ == "__main__":
    main()
