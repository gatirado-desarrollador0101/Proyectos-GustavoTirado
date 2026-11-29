print("=========")
print("Conversor")
print("========= \n")

print("Menú de opciones: ")
print("Presiona 1 para convertir de  número a palabra.")
print("Presiona 2 para convertir de  palabra a número. ")

opcion = int(input("¿cuál es tu opción deseada?:"))

if opcion == 1:
    print(" Conversor de número a palabra. ")

    opcion_uno = int(input("¿Cuál es el número que deseas convertir a palabra?: "))

    if opcion_uno == 1:
        print("El número es 'UNO'")
    elif opcion_uno == 2:
        print("El número es 'DOS'")
    elif opcion_uno == 3:
        print("El número es 'TRES'")
    elif opcion_uno == 4:
        print("El número es 'CUATRO'")
    elif opcion_uno == 5:
        print("El número es 'CINCO'")
    elif opcion_uno == 6:
        print("El número es 'SEIS'")
    elif opcion_uno == 7:
        print("El número es 'SIETE'")
    elif opcion_uno == 8:
        print("El número es 'OCHO'")
    elif opcion_uno == 9:
        print("El número es 'NUEVE'")
    elif opcion_uno == 10:
        print("El número es 'DIEZ'")
    else:
        print("El número seleccionado no está registrado")

elif opcion == 2:
    print(" Conversor de palabra a número. ")

    opcion_dos = input("¿Cuál es la palabra que deseas convertir a número?: ")
    opcion_dos = opcion_dos.lower()

    if opcion_dos == "uno":
        print("El número es '1'")
    elif opcion_dos == "dos":
        print("El número es '2'")
    elif opcion_dos == "tres":
        print("El número es '3'")
    elif opcion_dos == "cuatro":
        print("El número es '4'")
    elif opcion_dos == "cinco":
        print("El número es '5'")
    elif opcion_dos == "seis":
        print("El número es '6'")
    elif opcion_dos == "siete":
        print("El número es '7'")
    elif opcion_dos == "ocho":
        print("El número es '8'")
    elif opcion_dos == "nueve":
        print("El número es '9'")
    elif opcion_dos == "diez":
        print("El número es '10'")
    else:
        print("El número seleccionado no está registrado.")

else:
    print("opción no disponible")

print("Fin.")
    











