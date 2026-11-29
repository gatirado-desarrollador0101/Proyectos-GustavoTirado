#creando mi propia excepcion personalizada
class MiExcepcion(Exception):
    def __init__(self,err):
        print(f"Impresionante, cometiste el siguiente error: {err}")


#Lanzando mi propia excepcion
#raise MiExcepcion("jajajaja, persona poca culta")

#manejándola
try:
     raise MiExcepcion("jajajaja, persona poca culta")
except:
     print("Como vas a cometer ese error?")