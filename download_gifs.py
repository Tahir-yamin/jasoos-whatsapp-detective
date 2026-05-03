import urllib.request
import urllib.parse
import json
import re
import os
import ssl
import time

# Disable SSL verification for simplicity
ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

def get_ddg_gifs(query, max_results=10):
    print(f"Searching for {query}...")
    url = f"https://html.duckduckgo.com/html/?q={urllib.parse.quote(query + ' filetype:gif')}"
    req = urllib.request.Request(
        url, 
        data=None, 
        headers={
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
    )
    
    try:
        html = urllib.request.urlopen(req, context=ctx).read().decode('utf-8')
        # DDG image links are often in a slightly obscured format or just direct links if we look at the a tags
        # Let's just use a regex to find anything ending in .gif
        gif_urls = re.findall(r'href="([^"]+\.gif)"', html)
        
        # Also try to find image src if it's a gif
        if not gif_urls:
            gif_urls = re.findall(r'src="([^"]+\.gif)"', html)
            
        # Often DDG redirects, let's try a different regex
        if not gif_urls:
            gif_urls = re.findall(r'https?://[^"\'\s]+\.gif', html)

        # Remove duplicates
        gif_urls = list(set(gif_urls))
        
        print(f"Found {len(gif_urls)} potential GIFs for '{query}'")
        return gif_urls[:max_results]
    except Exception as e:
        print(f"Error searching {query}: {e}")
        return []

def download_gif(url, prefix, index):
    filename = f"{prefix}_{index}.gif"
    try:
        print(f"Downloading {filename} from {url[:50]}...")
        req = urllib.request.Request(
            url, 
            data=None, 
            headers={'User-Agent': 'Mozilla/5.0'}
        )
        data = urllib.request.urlopen(req, timeout=10, context=ctx).read()
        
        # Verify it's actually a GIF (basic magic number check)
        if data.startswith(b'GIF87a') or data.startswith(b'GIF89a'):
            with open(filename, 'wb') as f:
                f.write(data)
            print(f"  Success: {filename} ({len(data)} bytes)")
            return filename
        else:
            print(f"  Failed: {filename} is not a valid GIF.")
            return None
    except Exception as e:
        print(f"  Failed: {e}")
        return None

def main():
    queries = {
        "success": ["success meme gif", "winning meme gif", "celebration meme gif", "yes meme gif"],
        "fail": ["epic fail meme gif", "disappointed meme gif", "facepalm meme gif", "crying meme gif"]
    }
    
    downloaded_files = {"success": [], "fail": []}
    
    for category, q_list in queries.items():
        count = 10  # start index for new gifs to not overwrite success1.gif etc
        for query in q_list:
            urls = get_ddg_gifs(query, 5)
            for url in urls:
                # Need to unescape URL if it's from DDG redirect
                if 'ad_provider' in url or 'uddg=' in url:
                    try:
                        import urllib.parse
                        m = re.search(r'uddg=([^&]+)', url)
                        if m:
                            url = urllib.parse.unquote(m.group(1))
                    except:
                        pass
                        
                # Skip giphy html pages that end in gif (they usually don't have .gif extension but just in case)
                if 'giphy.com/gifs/' in url: continue
                
                filename = download_gif(url, category, count)
                if filename:
                    downloaded_files[category].append(filename)
                    count += 1
                time.sleep(1)
                
                if count >= 30: # Limit to 20 per category for this run
                    break
            if count >= 30:
                break
                
    print("\nDownload Summary:")
    print(f"Success GIFs: {len(downloaded_files['success'])}")
    print(f"Fail GIFs: {len(downloaded_files['fail'])}")
    
    # Generate the JS array structure
    print("\nJS Update:")
    print("success: " + json.dumps(downloaded_files["success"]))
    print("failure: " + json.dumps(downloaded_files["fail"]))

if __name__ == "__main__":
    main()
