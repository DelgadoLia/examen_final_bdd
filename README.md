Comandos para ejecutar:

docker run -d --name final-farmacia -p 27017:27017 mongo:7

cd seccion2-recetas

Get-Content crear-coleccion.js | docker exec -i final-farmacia mongosh --quiet

Get-Content cargar-recetas.js  | docker exec -i final-farmacia mongosh --quiet

Get-Content indice.js          | docker exec -i final-farmacia mongosh --quiet
