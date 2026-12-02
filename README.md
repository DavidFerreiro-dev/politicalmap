# 🗺️ POLITICAL MAP
 
**Herramienta interactiva de posicionamiento ideológico** de partidos políticos de España y otros 10 países, visualizados en una brújula de dos ejes: izquierda/derecha y liberal/comunitarista.
 
👉 **[Ver el mapa](https://mapapolitico.netlify.app)** · **[Hacer el test de afinidad](https://mapapolitico.netlify.app/test.html)**
 
---
 
## ⚠️ Aviso importante
 
> **El posicionamiento de los partidos en el mapa es una interpretación basada en sus programas, declaraciones públicas, votaciones parlamentarias y trayectoria política.** No representa una clasificación oficial ni pretende ser neutral en términos absolutos. Cualquier ejercicio de este tipo implica criterio editorial.
>
> Si crees que algún partido está mal posicionado o tienes sugerencias, puedes abrir un [Issue](../../issues) o un [Pull Request](../../pulls).
 
---
 
## ¿Qué es esto?
 
Un mapa político interactivo que sitúa a los partidos sobre una **brújula de dos dimensiones**:
 
- **Eje horizontal:** Izquierda ←→ Derecha (económico y social)
- **Eje vertical:** Liberal/Individualista ↕ Comunitarista/Colectivista (rol del Estado y la comunidad)
Esto da lugar a cuatro cuadrantes:
 
| | Izquierda | Derecha |
|---|---|---|
| **Comunitarista** | Socialismo, comunismo, nacionalismo de izquierdas | Conservadurismo, nacionalismo, democracia cristiana |
| **Liberal** | Progresismo libertario, izquierda liberal | Liberalismo clásico, libertarianismo |
 
---
 
## 🌍 Regiones disponibles
 
España · Galicia · Unión Europea · EE.UU. · Argentina · Francia · Alemania · Reino Unido · Italia · Chile · Perú · Cuba
 
---
 
## ✨ Funcionalidades
 
- 📍 Mapa interactivo con zoom y desplazamiento
- 🔍 Búsqueda por partido, siglas o líder
- 📋 Ficha detallada con programa, ideología y escaños
- 📊 Evolución histórica de escaños
- 🏛️ Hemiciclo parlamentario
- ⏱️ Slider de evolución ideológica histórica de cada partido
- ⚖️ Comparador de dos partidos con % de afinidad
- 🧭 [Test de afinidad política](test.html) para descubrir con qué partido te identificas más
---
 
## 🛠️ Tecnología

HTML, CSS y JavaScript puro con ES Modules nativos. No usa frameworks ni requiere dependencias de Node.

Como los módulos cargan `database.json` con `fetch`, sirve el proyecto desde HTTP en vez de abrir `index.html` directamente:

```bash
python -m http.server 8000
```

Después abre `http://localhost:8000`.
 
---
 
## 📄 Licencia
 
Los datos son de elaboración propia con fines informativos y educativos. Los logos y fotografías pertenecen a sus respectivos propietarios.
