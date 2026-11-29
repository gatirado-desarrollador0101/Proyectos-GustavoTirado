import re 

texto = '''Hola Gustavo. esta es la cadena 1. como estas sos un genio
Esta es la línea 26625 del texto.
Esta es la línea ababababbb2 de textoababb.
Y esta es la final (línea 3) definitiva mi genio'''

#haciendo una busca simple
#resultado = re.findall("Esta",texto,flags=re.IGNORECASE)

#\d -> busga dígitos númericos del 0-9
#resultado = re.findall(r"\d",texto)

#\D -> busga TODO MENOS dígitos númericos del 0-9
#resultado = re.findall(r"\D",texto)

#\w -> busga caracteres alfanúmericos [a-z A-Z 0-9 _]
#resultado = re.findall(r"\w",texto)

#\W -> busga TODO MENOS caracteres alfanúmericos [a-z A-Z 0-9 _]
#resultado = re.findall(r"\W",texto)

#\s -> busga espacios en blanco -> espacios,tabs,saltos de línea
#resultado = re.findall(r"\s",texto)

#\S -> busga TODO MENOS  espacios en blanco -> espacios,tabs,saltos de línea
#resultado = re.findall(r"\S",texto)

#. -> busca TODO MENOS  saltos en líneas
#resultado = re.findall(r'.',texto)

#\n -> busca  saltos en líneas
#resultado = re.findall(r'\n',texto)

#\ -> cancelar caracteres especiales, cancelando la función del punto y buscando puntos
#resultado = re.findall(r'\.',texto)

#armando una cadena que busque un número, seguido de un texto, seguido de un punto y un espacio
#resultado = re.findall(f'\d\.\s',texto)

#^ -> busca el comienzo de una línea (buscando hola al principio de la línea)
#flags=re.M activa la multilínea
#resultado = re.findall(f'^Esta',texto,flags=re.M)

#$ -> busca el final de una línea 
#resultado = re.findall(f'genio$',texto,flags=re.M)

#{n} -> busca n cantidad  de veces el valor de la izquierda
#resultado = re.findall(r'\d{3}\s',texto)

#{n,m} -> al menos n,como maximo m
#resultado = re.findall(r'\d{2,4}',texto)

#(r'[ab]{2}')-> busca en conjunto
#resultado = re.findall(r'[ab]{2}',texto)

# | -> busca una cosa o la otra
resultado = re.findall(r'\d{2,4}|Hola',texto)


print(resultado)