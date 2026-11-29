import re

text = "Este es un ejemplo de una página web: https://www.proyectogustavomolina.com https://www.example.com y también podemos"

pattern = "https?://[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"

result = re.findall(pattern, text)

print(result)