#!/usr/bin/env python3
"""
MorBack - Simplified Video/Image Background Removal
Uses rembg for images, FFmpeg for video
"""

import sys
import os
import subprocess
from PIL import Image
from rembg import remove

def process_image(input_path, output_path):
    """Process single image with rembg"""
    try:
        print(f"Processing image: {input_path}")
        
        # Open and process image
        with Image.open(input_path) as img:
            # Remove background
            output = remove(img)
            
            # Save as PNG with transparency
            output.save(output_path, 'PNG')
            
        print(f"✅ Image processed successfully: {output_path}")
        return True
        
    except Exception as e:
        print(f"❌ Error processing image: {str(e)}")
        return False

def process_video_ffmpeg(input_path, output_path):
    """Process video using FFmpeg chroma key (green screen)"""
    try:
        print(f"Processing video with FFmpeg: {input_path}")
        
        # FFmpeg command for green screen removal
        # chromakey filter removes green background
        cmd = [
            'ffmpeg',
            '-i', input_path,
            '-vf', 'chromakey=0x00FF00:0.1:0.2',  # Green screen removal
            '-c:v', 'libvpx-vp9',  # VP9 codec (supports alpha)
            '-pix_fmt', 'yuva420p',  # Pixel format with alpha
            '-c:a', 'copy',  # Copy audio without re-encoding
            '-y',  # Overwrite output
            output_path
        ]
        
        print("Running FFmpeg...")
        
        # Run FFmpeg
        process = subprocess.Popen(
            cmd,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            universal_newlines=True
        )
        
        # Wait for completion
        stdout, stderr = process.communicate()
        
        if process.returncode == 0:
            print(f"✅ Video processed successfully: {output_path}")
            return True
        else:
            print(f"❌ FFmpeg error: {stderr}")
            return False
            
    except FileNotFoundError:
        print("❌ Error: FFmpeg not found. Please install FFmpeg.")
        return False
    except Exception as e:
        print(f"❌ Error processing video: {str(e)}")
        return False

def main():
    if len(sys.argv) < 4:
        print("Usage: python process-video-simple.py <input> <output> <type>")
        print("  type: 'video' or 'image'")
        sys.exit(1)
    
    input_file = sys.argv[1]
    output_file = sys.argv[2]
    file_type = sys.argv[3]
    
    # Check input file exists
    if not os.path.exists(input_file):
        print(f"❌ Error: Input file not found: {input_file}")
        sys.exit(1)
    
    # Process based on type
    if file_type == 'image':
        success = process_image(input_file, output_file)
    elif file_type == 'video':
        success = process_video_ffmpeg(input_file, output_file)
    else:
        print(f"❌ Error: Unknown type '{file_type}'. Use 'video' or 'image'")
        sys.exit(1)
    
    # Exit with appropriate code
    sys.exit(0 if success else 1)

if __name__ == "__main__":
    main()
