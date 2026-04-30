#!/usr/bin/env python3
"""
MorBack - Professional Video Background Removal
Uses rembg for AI-powered background removal
"""

import sys
import cv2
import numpy as np
from rembg import remove
from PIL import Image
import io

def process_frame(frame):
    """Remove background from a single frame"""
    # Convert BGR to RGB
    rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    
    # Convert to PIL Image
    pil_image = Image.fromarray(rgb_frame)
    
    # Remove background using rembg (AI model)
    output = remove(pil_image)
    
    # Convert back to numpy array
    result = np.array(output)
    
    # Convert RGBA to BGRA for OpenCV
    if result.shape[2] == 4:
        result = cv2.cvtColor(result, cv2.COLOR_RGBA2BGRA)
    
    return result

def process_video(input_path, output_path):
    """Process entire video file"""
    # Open input video
    cap = cv2.VideoCapture(input_path)
    
    if not cap.isOpened():
        print(f"Error: Cannot open video file {input_path}")
        sys.exit(1)
    
    # Get video properties
    fps = cap.get(cv2.CAP_PROP_FPS)
    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    
    print(f"Processing video: {width}x{height} @ {fps}fps, {total_frames} frames")
    
    # Create output video writer with VP9 codec and alpha channel
    fourcc = cv2.VideoWriter_fourcc(*'VP90')
    out = cv2.VideoWriter(
        output_path,
        fourcc,
        fps,
        (width, height),
        True  # isColor
    )
    
    if not out.isOpened():
        print(f"Error: Cannot create output video {output_path}")
        sys.exit(1)
    
    frame_count = 0
    
    while True:
        ret, frame = cap.read()
        if not ret:
            break
        
        # Process frame
        processed = process_frame(frame)
        
        # Write to output
        out.write(processed)
        
        frame_count += 1
        progress = (frame_count / total_frames) * 100
        print(f"Progress: {progress:.1f}% ({frame_count}/{total_frames})", end='\r')
    
    print(f"\nCompleted! Processed {frame_count} frames")
    
    # Release resources
    cap.release()
    out.release()

def process_image(input_path, output_path):
    """Process single image"""
    # Read image
    img = Image.open(input_path)
    
    # Remove background
    output = remove(img)
    
    # Save as PNG with transparency
    output.save(output_path, 'PNG')
    print(f"Image processed successfully: {output_path}")

if __name__ == "__main__":
    if len(sys.argv) < 4:
        print("Usage: python process-video.py <input> <output> <type>")
        print("  type: 'video' or 'image'")
        sys.exit(1)
    
    input_file = sys.argv[1]
    output_file = sys.argv[2]
    file_type = sys.argv[3]
    
    if file_type == 'video':
        process_video(input_file, output_file)
    elif file_type == 'image':
        process_image(input_file, output_file)
    else:
        print(f"Error: Unknown type '{file_type}'")
        sys.exit(1)
