## Cómo usarlo

### Sección II: Recetas
```powershell
docker run -d --name final-farmacia -p 27017:27017 mongo:7
cd seccion2-recetas
Get-Content crear-coleccion.js | docker exec -i final-farmacia mongosh --quiet
Get-Content cargar-recetas.js  | docker exec -i final-farmacia mongosh --quiet
Get-Content indice.js          | docker exec -i final-farmacia mongosh --quiet
```

### Sección III: Replica set
Ejecutar los comandos de `seccion3-replica/comandos.ps1` desde esa carpeta.

### Sección IV: Sharding
Ejecutar los comandos de `seccion4-sharding/comandos.ps1` desde esa carpeta.

