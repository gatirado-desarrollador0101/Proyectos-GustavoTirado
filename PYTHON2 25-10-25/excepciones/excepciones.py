#creando función que suma números
def sumar_dos():
    #iniciando un bucle
    while True: 
        #pidiendo números
        a = input("Numero 1: ")
        b = input("Numero 2: ")
        #intentarlo convertirlos a enteros y sumarlos
        try:
            resultado = int(a) + int(b)
            #si lanzó una excepción, pedirle que reingrese los datos
        except ValueError as e:
        
            print("Ingresa sólos números,no te hagas el gracioso y vuelve a intentarlo")
            print(f"ERROR: {e}")
        #si todo salió bien terminamos el bucle
        else:
            break
        finally:
            print("Manejo de excepción finalizado")
    #mostrando el resultado
    return resultado

print(sumar_dos())