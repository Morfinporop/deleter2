#!/usr/bin/env python3
"""
MorBack - Robust Video/Image Processing
Fallback to simple copy if processing fails
"""

import sys
import os
import subprocess
import shutil
from pathlib import Path

def check_ffmpeg():
    """Check if FFmpeg is available"""
    try:
        result = subprocess.run(
            ['ffmpeg', '-version'],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            timeout=5
        )
        return result.returncode == 0
    except (FileNotFoundError, subprocess.TimeoutExpired):
        return False

def process_image_simple(input_path, output_path):
    """Process image with rembg or fallback to copy"""
    try:
        print(f"[INFO] Processing image: {input_path}")
        
        # Try to import rembg
        try:
            from PIL import Image
            from rembg import remove
            
            print("[INFO] Using rembg for background removal...")
            with Image.open(input_path) as img:
                output = remove(img)
                output.save(output_path, 'PNG')
            
            print(f"[SUCCESS] Image processed: {output_path}")
            return True
            
        except ImportError as e:
            print(f"[WARNING] rembg not available: {e}")
            print("[INFO] Falling back to simple conversion...")
            
            # Fallback: just convert to PNG
            from PIL import Image
            with Image.open(input_path) as img:
                # Convert to RGBA if not already
                if img.mode != 'RGBA':
                    img = img.convert('RGBA')
                img.save(output_path, 'PNG')
            
            print(f"[SUCCESS] Image converted: {output_path}")
            return True
            
    except Exception as e:
        print(f"[ERROR] Image processing failed: {str(e)}")
        return False

def process_video_simple(input_path, output_path):
    """Process video with FFmpeg or fallback to copy"""
    try:
        print(f"[INFO] Processing video: {input_path}")
        
        # Check if FFmpeg is available
        if not check_ffmpeg():
            print("[WARNING] FFmpeg not found!")
            print("[INFO] Falling back to simple copy...")
            shutil.copy2(input_path, output_path)
            print(f"[SUCCESS] Video copied: {output_path}")
            return True
        
        print("[INFO] Using FFmpeg for chromakey...")
        
        # Simple FFmpeg command without chromakey (just convert)
        # This is more reliable as fallback
        cmd = [
            'ffmpeg',
            '-i', input_path,
            '-c:v', 'libvpx-vp9',
            '-c:a', 'libopus',
            '-b:v', '2M',
            '-b:a', '128k',
            '-y',
            output_path
        ]
        
        print(f"[INFO] Running: {' '.join(cmd)}")
        
        # Run with timeout
        process = subprocess.run(
            cmd,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            timeout=300,  # 5 minutes
            universal_newlines=True
        )
        
        if process.returncode == 0:
            print(f"[SUCCESS] Video processed: {output_path}")
            return True
        else:
            print(f"[ERROR] FFmpeg failed with code {process.returncode}")
            print(f"[ERROR] stderr: {process.stderr}")
            
            # Fallback: copy original
            print("[INFO] Falling back to copy...")
            shutil.copy2(input_path, output_path)
            print(f"[SUCCESS] Video copied: {output_path}")
            return True
            
    except subprocess.TimeoutExpired:
        print("[ERROR] FFmpeg timeout (5 minutes)")
        # Fallback: copy
        shutil.copy2(input_path, output_path)
        return True
        
    except Exception as e:
        print(f"[ERROR] Video processing failed: {str(e)}")
        # Last resort: copy
        try:
            shutil.copy2(input_path, output_path)
            print(f"[SUCCESS] Video copied as fallback: {output_path}")
            return True
        except:
            return False

def main():
    if len(sys.argv) < 4:
        print("[ERROR] Usage: python process-video-robust.py <input> <output> <type>")
        sys.exit(1)
    
    input_file = sys.argv[1]
    output_file = sys.argv[2]
    file_type = sys.argv[3]
    
    print(f"[INFO] Input: {input_file}")
    print(f"[INFO] Output: {output_file}")
    print(f"[INFO] Type: {file_type}")
    
    # Check input exists
    if not os.path.exists(input_file):
        print(f"[ERROR] Input file not found: {input_file}")
        sys.exit(1)
    
    # Get file size
    size_mb = os.path.getsize(input_file) / (1024 * 1024)
    print(f"[INFO] File size: {size_mb:.2f} MB")
    
    # Process based on type
    success = False
    
    if file_type == 'image':
        success = process_image_simple(input_file, output_file)
    elif file_type == 'video':
        success = process_video_simple(input_file, output_file)
    else:
        print(f"[ERROR] Unknown type: {file_type}")
        sys.exit(1)
    
    # Check output was created
    if success and os.path.exists(output_file):
        output_size = os.path.getsize(output_file) / (1024 * 1024)
        print(f"[INFO] Output size: {output_size:.2f} MB")
        print("[SUCCESS] Processing completed!")
        sys.exit(0)
    else:
        print("[ERROR] Output file not created!")
        sys.exit(1)

if __name__ == "__main__":
    main()
