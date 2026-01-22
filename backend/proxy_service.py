import requests
from fastapi import HTTPException
from fastapi.responses import Response
import logging

logger = logging.getLogger(__name__)

async def fetch_google_drive_image(file_id: str):
    """
    Fetch image from Google Drive and return as response
    """
    try:
        # Try multiple Google Drive URL formats
        urls = [
            f"https://drive.google.com/uc?export=view&id={file_id}",
            f"https://drive.google.com/thumbnail?id={file_id}&sz=w1000",
            f"https://lh3.googleusercontent.com/d/{file_id}=w1000"
        ]
        
        for url in urls:
            try:
                response = requests.get(url, timeout=10, allow_redirects=True)
                if response.status_code == 200 and 'image' in response.headers.get('Content-Type', ''):
                    return Response(
                        content=response.content,
                        media_type=response.headers.get('Content-Type', 'image/jpeg'),
                        headers={
                            'Cache-Control': 'public, max-age=86400',
                            'Access-Control-Allow-Origin': '*'
                        }
                    )
            except Exception as e:
                logger.warning(f"Failed to fetch from {url}: {str(e)}")
                continue
        
        raise HTTPException(status_code=404, detail="Image not found or not accessible")
        
    except Exception as e:
        logger.error(f"Error fetching Google Drive image: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch image")
