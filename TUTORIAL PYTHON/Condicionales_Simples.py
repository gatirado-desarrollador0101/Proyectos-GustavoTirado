print("Sistema para calcular el promedio de un alumno.")

nombre = input("Para comenzar, ¿Cuál es tu nombre?: ")

matemáticas = int(input(nombre + " ¿Cuál es tu calificación en matemáticas?: "))
química = int(input(nombre + " ¿Cuál es tu calificación en química?: "))
biología = int(input(nombre + " ¿Cuál es tu calificación en biología?: "))
física = int(input(nombre + " ¿Cuál es tu calificación en física?: "))
lenguaje = int(input(nombre + " ¿Cuál es tu calificación lenguaje?: "))
filosofía = int(input(nombre + " ¿Cuál es tu calificación en filosofía?: "))
inglés = int(input(nombre + " ¿Cuál es tu calificación en inglés?: "))
sociales = int(input(nombre + " ¿Cuál es tu calificación en sociales?: "))
música = int(input(nombre + " ¿Cuál es tu calificación en música?: "))

promedio = (matemáticas + química + biología + física + lenguaje + filosofía + inglés + sociales + música) / 9
promedio = int(promedio)

if promedio >= 6:
    print('Felicidades ' + nombre + ' "aprobaste" con un promedio de: ', promedio)

print("Fin.")

