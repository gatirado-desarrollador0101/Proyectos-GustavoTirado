print("Sistema para calcular el promedio de un alumno")

nombre = input("Para comenzar, ¿Cuáls es tu nombre?: ")

matemáticas = float(input(nombre + " ¿Cuál es tu calificación en matemáticas?: "))
quimica = float(input(nombre + " ¿Cuál es tu calificación en quimica?: "))
biología = float(input(nombre + " ¿Cuál es tu calificación en biología?: "))
promedio = (matemáticas + quimica + biología) /3

if promedio >= 6:
    print('Felicidades ' + nombre + ' "Aprobaste" con un promedio de: ', promedio)
    print('Felicidades ' + nombre + ' "Aprobaste" con un promedio de: ', round(promedio,2))
else:
    print("Lo sentimos " + nombre + " has 'reprobado' con un promedio de: ", promedio)
    print("Lo sentimos " + nombre + " has 'reprobado' con un promedio de: ", round(promedio,1))

print("Fin.")
    

