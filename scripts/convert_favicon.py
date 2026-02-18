from PIL import Image
import sys

src = r"assets/images/logo.jpg"
out = r"assets/images/favicon.ico"

try:
    img = Image.open(src)
    sizes = [(16,16),(32,32),(48,48),(64,64)]
    img.save(out, format='ICO', sizes=sizes)
    print('Saved', out)
except Exception as e:
    print('Error:', e)
    sys.exit(1)
